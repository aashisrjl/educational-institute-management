from datetime import datetime

from django.db import transaction
from django.db.models import Count, F, OuterRef, Q, Subquery, Sum
from django.db.models.expressions import Window
from django.db.models.functions import Rank
from django.utils import timezone
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from edu_platform.assessment.api.v1.serializers import (
    AnswerOptionsDetailAdminSerializer,
    ParentQuestionSerializer,
    QuestionImageSerializer,
    SolutionSerializer,
)
from edu_platform.assessment.models import Question, Section
from edu_platform.core.utils import get_or_not_found
from edu_platform.exam.model_choices import ExamRequestStatus
from edu_platform.exam.models import (
    Exam,
    ExamAdmitCard,
    ExamAttempt,
    ExamQuestionAnswerAttempt,
    ExamRequest,
    ExamSet,
)
from edu_platform.result.model_choices import ResultTypeChoices
from edu_platform.result.models import ExamResult, SectionResult
from edu_platform.result.utils import (
    calculate_grade,
    update_existing_result,
    update_existing_section_result,
    validate_imported_file,
)


class PreviewResultQuestionSerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()
    parent = ParentQuestionSerializer(read_only=True)
    section = serializers.SlugRelatedField(
        slug_field="name", queryset=Section.objects.all(), required=False
    )
    question_answer_options = AnswerOptionsDetailAdminSerializer(
        many=True, read_only=True
    )
    question_images = QuestionImageSerializer(
        many=True, read_only=True, source="question_question_images"
    )
    question_solution = SolutionSerializer(read_only=True)
    exam_attempt_details = serializers.SerializerMethodField()
    bookmark_id = serializers.SerializerMethodField()

    class Meta:
        model = Question
        fields = [
            "id",
            "question_text",
            "question_images",
            "subject",
            "section",
            "marks",
            "has_child",
            "parent",
            "question_answer_options",
            "question_solution",
            "children",
            "exam_attempt_details",
            "bookmark_id",
        ]

    def get_bookmark_id(self, obj):
        user = self.context.get("user")
        bookmark = obj.question_bookmark_question.all()
        if bookmark:
            users_bookmark = bookmark.filter(user=user).first()
            if users_bookmark:
                return users_bookmark.id
        return None

    def get_children(self, obj):
        if hasattr(obj, "parent_question"):
            children = obj.parent_question.all()
            if children.exists():
                return PreviewResultQuestionSerializer(
                    children, many=True, context=self.context
                ).data
        return None

    def get_exam_attempt_details(self, instance):
        user_id = self.context.get("user").id
        exam_id = self.context.get("exam_id")

        attempt = ExamQuestionAnswerAttempt.objects.filter(
            user_id=user_id, exam_id=exam_id, question_id=instance.id
        ).first()
        if attempt:
            return ExamQuestionAnswerAttemptSerializer(attempt).data
        return None

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        exam_attempt_details = self.get_exam_attempt_details(instance)
        if exam_attempt_details:
            representation["exam_attempt_details"] = exam_attempt_details
        return representation


class ExamQuestionAnswerAttemptSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamQuestionAnswerAttempt
        fields = ["exam", "user", "question", "answer_option", "is_correct"]

    def create(self, validated_data):
        exam = Exam.objects.get(id=validated_data.get("exam").id)
        if (
            timezone.make_aware(
                datetime.combine(exam.date, exam.end_time),
                timezone.get_current_timezone(),
            )
            < timezone.now()
        ):
            raise ValidationError({"message": "Exam end time exceeded."})
        return super().create(validated_data)

    def update(self, instance, validated_data):
        exam = instance.exam
        if (
            timezone.make_aware(
                datetime.combine(exam.date, exam.end_time),
                timezone.get_current_timezone(),
            )
            < timezone.now()
        ):
            raise ValidationError({"message": "Exam end time exceeded."})
        return super().update(instance, validated_data)


class ResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamResult
        fields = ["user", "exam", "marks"]

    def validate(self, attrs):
        request = self.context.get("request")

        if request.method == "POST":
            user = attrs.get("user")
            exam = attrs.get("exam")

            # Check for an existing exam attempt
            if exam.type == "on":
                exam_attempt = ExamAttempt.objects.filter(exam=exam, user=user).first()
                if not exam_attempt:
                    raise ValidationError(
                        "There is no exam attempt for this user in this exam."
                    )

            # Combine date and end_time into a full datetime object
            if exam.date and exam.end_time:
                # Make sure the datetime object is timezone aware
                exam_end_datetime = timezone.make_aware(
                    datetime.combine(exam.date, exam.end_time)
                )
                # Ensure the result can only be added after the exam's scheduled end datetime
                if exam_end_datetime > timezone.now():
                    raise ValidationError(
                        "You cannot add results before the exam has officially ended."
                    )

            # Check for an existing exam result to prevent duplicates
            if ExamResult.objects.filter(exam=exam, user=user).exists():
                raise ValidationError("Exam result for this user already exists!")
            return attrs
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        grade = calculate_grade(validated_data.get("marks"))
        validated_data["grade"] = grade
        validated_data["type"] = "ma"
        return super().create(validated_data)

    def update(self, instance, validated_data):
        validated_data.pop("exam", None)
        validated_data.pop("user", None)
        validated_data.pop("type", None)
        return super().update(instance, validated_data)


class ImportMarksSerializer(serializers.Serializer):
    file = serializers.FileField()

    def validate(self, data):
        exam_id = self.context.get("exam_id")
        exam_qs = Exam.objects.all()
        get_or_not_found(exam_qs, pk=exam_id)
        return data

    @transaction.atomic
    def create(self, validated_data):
        exam = Exam.objects.get(id=self.context.get("exam_id"))
        exam_full_marks = exam.admission_test.full_marks
        data = validated_data.pop("file")

        # Validate and parse imported file
        marks_obtained_by_student, sections = validate_imported_file(data)

        # Pre-fetch all sections in one query, creating a dictionary for easy lookup
        section_qs = Section.objects.filter(
            name__in=sections, admission_test=exam.admission_test
        )
        section_full_marks_dict = {
            section: sum(
                Question.objects.filter(section=section)
                .exclude(marks__isnull=True)
                .values_list("marks", flat=True)
            )
            for section in section_qs
        }

        # getting student's admit cards
        roll_numbers = list(marks_obtained_by_student.keys())
        admit_cards = ExamAdmitCard.objects.filter(exam=exam, roll_no__in=roll_numbers)
        admit_card_map = {admit.roll_no: admit for admit in admit_cards}

        # Initialize data structures for bulk operations
        result_dict, section_result_dict = {}, {}
        student_user_list = [admit_card_map[roll].user for roll in roll_numbers]
        section_results_to_create, new_results = [], []

        for roll_no, student_data in marks_obtained_by_student.items():
            marks_obtained = student_data.pop("marks_obtained")

            if roll_no not in admit_card_map:
                raise ValidationError(
                    {"message": f"Invalid student with roll no. {roll_no}"}
                )

            admit_card = admit_card_map[roll_no]
            if marks_obtained > exam_full_marks or marks_obtained < 0:
                raise ValidationError(
                    {
                        "message": f"Invalid marks entered for student with roll no. {roll_no}"
                    }
                )

            # Prepare exam result data
            grade = calculate_grade(marks_obtained)
            result_dict[admit_card.user.id] = {
                "exam": exam,
                "user": admit_card.user,
                "marks": marks_obtained,
                "grade": grade,
                "type": ResultTypeChoices.MANUAL,
            }

            # Prepare section results
            for section_name, marks in student_data.items():
                section = section_qs.get(name=section_name)
                section_full_marks = section_full_marks_dict[section]
                if marks > section_full_marks:
                    raise ValidationError(
                        {"message": f"Invalid section marks for roll no. {roll_no}"}
                    )

                section_results_to_create.append(
                    SectionResult(
                        exam=exam,
                        user=admit_card.user,
                        section=section,
                        marks=marks,
                        type=ResultTypeChoices.MANUAL,
                    )
                )

                section_result_dict[(admit_card.user.id, section.id)] = {
                    "marks": marks,
                    "type": ResultTypeChoices.MANUAL,
                }

        # Bulk update/create ExamResults and SectionResults
        existing_results = ExamResult.objects.filter(
            exam=exam, user__in=student_user_list
        )
        update_data = update_existing_result(existing_results, result_dict)
        ExamResult.objects.bulk_update(update_data, ["marks", "grade"])

        # Create new ExamResults for students without existing records
        new_results.extend(
            ExamResult(
                exam=exam,
                user=user,
                marks=result_dict[user.id]["marks"],
                grade=result_dict[user.id]["grade"],
                type=ResultTypeChoices.MANUAL,
            )
            for user in student_user_list
            if not existing_results.filter(user=user).exists()
        )

        SectionResult.objects.bulk_create(
            section_results_to_create, ignore_conflicts=True
        )

        # Bulk update SectionResults
        existing_section_results = SectionResult.objects.filter(
            exam=exam, user__in=student_user_list, section__in=section_qs
        )
        update_section_data = update_existing_section_result(
            existing_section_results, section_result_dict
        )
        SectionResult.objects.bulk_update(update_section_data, ["marks", "type"])

        # Mark students as having attempted the exam
        ExamRequest.objects.filter(exam=exam, user__in=student_user_list).update(
            has_attempted=True
        )

        # Bulk create any remaining new exam results
        return ExamResult.objects.bulk_create(new_results)


class SectionResultSerializer(serializers.ModelSerializer):
    section_name = serializers.CharField(read_only=True, source="section.name")

    class Meta:
        model = SectionResult
        fields = ["id", "user", "exam", "section", "section_name", "marks"]
        read_only_fields = ["id", "section_name"]

    def validate(self, attrs):
        request = self.context.get("request")

        if request.method == "POST":
            user = attrs.get("user")
            exam = attrs.get("exam")
            marks = attrs.get("marks")
            section = attrs.get("section")
            admission_test = exam.admission_test

            sections_in_admission_tests = Section.objects.filter(
                admission_test=admission_test
            )
            if section not in sections_in_admission_tests:
                raise ValidationError("Invalid section.")

            exam_full_marks = exam.admission_test.full_marks
            if marks > exam_full_marks:
                raise ValidationError("Entered marks is greater than the full marks.")

            # Check for an existing exam attempt
            if exam.type == "on":
                exam_attempt = ExamAttempt.objects.filter(exam=exam, user=user).first()
                if not exam_attempt:
                    raise ValidationError(
                        "There is no exam attempt for this user in this exam."
                    )

            # Combine date and end_time into a full datetime object
            if exam.date and exam.end_time:
                # Make sure the datetime object is timezone aware
                exam_end_datetime = timezone.make_aware(
                    datetime.combine(exam.date, exam.end_time)
                )
                # Ensure the result can only be added after the exam's scheduled end datetime
                if exam_end_datetime > timezone.now():
                    raise ValidationError(
                        "You cannot add results before the exam has officially ended."
                    )

            # Check for an existing exam result to prevent duplicates
            # if ExamResult.objects.filter(exam=exam, user=user).exists():
            #     raise ValidationError("Exam result for this user already exists!")
            return attrs
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        exam = validated_data.get("exam")
        user = validated_data.get("user")
        marks = validated_data.get("marks")
        full_marks = exam.admission_test.full_marks
        section = validated_data.get("section")
        section_total_marks = sum(
            list(
                Question.objects.filter(section=section)
                .exclude(marks__isnull=True)
                .values_list("marks", flat=True)
            )
        )

        if marks > section_total_marks:
            raise ValidationError(
                {
                    "message": "Entered marks exceed the total marks of the section.",
                    "data": [],
                }
            )

        exam_result = {}
        exam_result["exam"] = exam
        exam_result["user"] = user
        exam_result["type"] = "ma"

        marks_list = list(
            SectionResult.objects.filter(user=user, exam=exam).values_list(
                "marks", flat=True
            )
        )
        marks_list.append(marks)
        total_marks = sum(marks_list)

        if total_marks > full_marks:
            raise ValidationError(
                {
                    "message": "Total marks obtained from each section exceeds the full marks.",
                    "data": [],
                }
            )

        grade = calculate_grade(total_marks)
        exam_result["grade"] = grade
        exam_result["marks"] = total_marks

        section_result = super().create(validated_data)
        ExamResult.objects.update_or_create(exam=exam, user=user, defaults=exam_result)

        return section_result

    @transaction.atomic
    def update(self, instance, validated_data):
        if "marks" in validated_data:
            marks = validated_data.get("marks")
            marks_list = list(
                SectionResult.objects.filter(
                    (~Q(id=instance.id)), user=instance.user, exam=instance.exam
                ).values_list("marks", flat=True)
            )
            marks_list.append(marks)
            total_marks = sum(marks_list)
            if total_marks > instance.exam.admission_test.full_marks:
                raise ValidationError(
                    {
                        "message": "Total marks obtained from each section exceeds the full marks.",
                        "data": [],
                    }
                )
            grade = calculate_grade(total_marks)
            exam_result_obj = ExamResult.objects.get(
                exam=instance.exam, user=instance.user
            )
            exam_result_obj.grade = grade
            exam_result_obj.marks = total_marks
            exam_result_obj.save()
        return super().update(instance, validated_data)


class ExamStudentResultSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    student_id = serializers.CharField()
    student_name = serializers.CharField()
    exam_date = serializers.DateField()
    marks_obtained = serializers.FloatField(allow_null=True)
    user_id = serializers.IntegerField()
    has_attempted = serializers.BooleanField()
    result_status = serializers.BooleanField()
    start_time = serializers.DateTimeField(allow_null=True)
    submission_time = serializers.DateTimeField(allow_null=True)
    result_id = serializers.IntegerField(allow_null=True)
    section_result = serializers.SerializerMethodField()

    def get_section_result(self, obj):
        section_results = SectionResult.objects.filter(
            exam_id=obj["exam__id"], user_id=obj["user_id"]
        ).order_by("section__id")
        return SectionResultSerializer(section_results, many=True).data


class SpecificResultSerializer(serializers.ModelSerializer):
    marks_obtained = serializers.SerializerMethodField()
    section_result = serializers.SerializerMethodField()
    full_marks = serializers.SerializerMethodField()
    rank = serializers.SerializerMethodField()
    pass_marks = serializers.FloatField(source="exam.admission_test.pass_marks")
    question_set_id = serializers.SerializerMethodField()
    total_question_count = serializers.SerializerMethodField(read_only=True)
    total_student_count = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = ExamRequest
        fields = [
            "exam",
            "user",
            "marks_obtained",
            "pass_marks",
            "question_set_id",
            "total_question_count",
            "full_marks",
            "rank",
            "total_student_count",
            "section_result",
        ]

    def get_marks_obtained(self, obj):
        result = ExamResult.objects.filter(exam=obj.exam, user=obj.user).first()
        if result:
            return result.marks
        return None

    def get_full_marks(self, obj):
        full_marks = (
            Exam.objects.filter(id=obj.exam.id).first().admission_test.full_marks
        )
        return full_marks

    def get_section_result(self, obj):
        total_marks_subquery = (
            Question.objects.filter(section=OuterRef("section"))
            .exclude(marks__isnull=True)
            .values("section")
            .annotate(total_marks=Sum("marks"))
            .values("total_marks")
        )

        section_result = (
            SectionResult.objects.filter(user=obj.user, exam=obj.exam)
            .annotate(
                section_name=F("section__name"),
                marks_obtained=F("marks"),
                total_marks=Subquery(total_marks_subquery),
            )
            .values("section", "section_name", "marks_obtained", "total_marks")
            .order_by("section__id")
        )
        return section_result

    def get_rank(self, obj):
        # Annotate rank for all users in the exam
        exam_results_with_rank = ExamResult.objects.filter(exam=obj.exam).annotate(
            rank=Window(expression=Rank(), order_by=F("marks").desc())
        )
        # user_result = exam_results_with_rank.filter(user=obj.user).first()
        user_result = next(
            (result for result in exam_results_with_rank if result.user == obj.user),
            None,
        )

        if user_result:
            return user_result.rank
        return None

    def get_question_set_id(self, obj):
        exam_set = ExamSet.objects.filter(exam=obj.exam).first()
        if exam_set:
            return exam_set.question_set.id
        return None

    def get_total_question_count(self, obj):
        total_question_count = (
            ExamRequest.objects.filter(id=obj.id)
            .prefetch_related("examset_set")
            .annotate(
                total_question_count=Count(
                    "exam__examset__question_set__question_set_question_set_question__question",
                    filter=Q(
                        exam__examset__question_set__question_set_question_set_question__question__has_child=False
                    ),
                    distinct=True,
                ),
            )
            .values_list("total_question_count", flat=True)[0]
        )
        return total_question_count

    def get_total_student_count(self, obj):
        total_student_count = ExamRequest.objects.filter(
            exam=obj.exam, is_approved=ExamRequestStatus.APPROVED
        ).count()
        return total_student_count


class DisplayPublishedUnpublishedResulSerializer(serializers.ModelSerializer):
    number_of_students = serializers.IntegerField()
    exam_date = serializers.DateField()

    class Meta:
        model = Exam
        fields = [
            "id",
            "name",
            "date",
            "number_of_students",
            "scheduled_result_time",
            "exam_date",
            "type",
        ]

from django.db import transaction
from django.db.models import Q
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from edu_platform.assessment.models import (
    AnswerOptions,
    AnswerOptionsImages,
    BookmarkQuestion,
    Question,
    QuestionImages,
    QuestionSet,
    QuestionSetQuestion,
    Solution,
    SolutionImages,
)
from edu_platform.core.utils import decode_base64_image, get_or_not_found
from edu_platform.entrance.models import Section


class AnswerOptionImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnswerOptionsImages
        fields = ["id", "answer_option", "image"]


class SolutionImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = SolutionImages
        fields = ["id", "solution", "image"]


class AnswerOptionsSerializer(serializers.ModelSerializer):
    answer_option_images = serializers.ListField(
        required=False,
        child=serializers.CharField(allow_blank=True, required=False),
        write_only=True,
    )

    class Meta:
        model = AnswerOptions
        fields = [
            "id",
            "answer_text",
            "answer_text_latex",
            "answer_option_images",
            "is_correct",
        ]
        extra_kwargs = {"id": {"read_only": False, "required": False}}


class AnswerOptionsStudentSerializer(serializers.ModelSerializer):
    answer_option_images = AnswerOptionImageSerializer(
        many=True, read_only=True, source="answer_option_answer_options_images"
    )

    class Meta:
        model = AnswerOptions
        fields = ["id", "answer_text", "answer_text_latex", "answer_option_images"]


class AnswerOptionsDetailAdminSerializer(serializers.ModelSerializer):
    answer_option_images = AnswerOptionImageSerializer(
        many=True, read_only=True, source="answer_option_answer_options_images"
    )

    class Meta:
        model = AnswerOptions
        fields = [
            "id",
            "answer_text",
            "answer_text_latex",
            "is_correct",
            "answer_option_images",
        ]


class AnswerOptionsDetailAdminNoAnswersSerializer(serializers.ModelSerializer):
    answer_option_images = AnswerOptionImageSerializer(
        many=True, read_only=True, source="answer_option_answer_options_images"
    )

    class Meta:
        model = AnswerOptions
        fields = ["id", "answer_text", "answer_text_latex", "answer_option_images"]


class SolutionSerializer(serializers.ModelSerializer):
    uploaded_solution_images = serializers.ListField(
        required=False,
        child=serializers.CharField(allow_blank=True, required=False),
        write_only=True,
    )
    solution_images = SolutionImageSerializer(
        many=True, read_only=True, source="solution_solution_images"
    )

    class Meta:
        model = Solution
        fields = [
            "id",
            "description",
            "uploaded_solution_images",
            "solution_images",
            "solution_latex",
        ]


class ParentQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ["id", "question_text", "question_image", "question_text_latex"]


class QuestionImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionImages
        fields = ["id", "question", "image"]


class QuestionDetailSerializer(serializers.ModelSerializer):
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

    bookmark_id = serializers.SerializerMethodField()

    class Meta:
        model = Question

        fields = [
            "id",
            "question_text",
            "question_text_latex",
            "question_images",
            "subject",
            "section",
            "marks",
            "has_child",
            "parent",
            "question_answer_options",
            "question_solution",
            "children",
            "bookmark_id",
        ]

    def get_children(self, obj):
        """
        Recursively serialize child questions, ensuring to pass the request context.
        """
        if hasattr(obj, "parent_question"):
            children = obj.parent_question.all()
            if children.exists():
                # Pass the context explicitly to the nested serializer
                return QuestionDetailSerializer(
                    children,
                    many=True,
                    context={"user": self.context.get("user")},
                ).data
        return None

    def get_bookmark_id(self, obj):
        user = self.context.get("user")
        bookmark = obj.question_bookmark_question.all()
        if bookmark:
            users_bookmark = bookmark.filter(user=user).first()
            if users_bookmark:
                return users_bookmark.id
        return None


class QuestionDetailWithoutAnswerSerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()
    parent = ParentQuestionSerializer(read_only=True)
    section = serializers.SlugRelatedField(
        slug_field="name", queryset=Section.objects.all(), required=False
    )
    question_answer_options = AnswerOptionsDetailAdminNoAnswersSerializer(
        many=True, read_only=True
    )
    question_images = QuestionImageSerializer(
        many=True, read_only=True, source="question_question_images"
    )

    bookmark_id = serializers.SerializerMethodField()

    class Meta:
        model = Question

        fields = [
            "id",
            "question_text",
            "question_text_latex",
            "question_images",
            "subject",
            "section",
            "marks",
            "has_child",
            "parent",
            "question_answer_options",
            "children",
            "bookmark_id",
        ]

    def get_children(self, obj):
        """
        Recursively serialize child questions, ensuring to pass the request context.
        """
        if hasattr(obj, "parent_question"):
            children = obj.parent_question.order_by("id").all()
            if children.exists():
                # Pass the context explicitly to the nested serializer
                return QuestionDetailWithoutAnswerSerializer(
                    children,
                    many=True,
                    context={"user": self.context.get("user")},
                ).data
        return None

    def get_bookmark_id(self, obj):
        user = self.context.get("user")
        bookmark = obj.question_bookmark_question.all()
        if bookmark:
            users_bookmark = bookmark.filter(user=user).first()
            if users_bookmark:
                return users_bookmark.id
        return None


class QuestionSerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()
    parent = ParentQuestionSerializer(read_only=True)
    section = serializers.SlugRelatedField(
        slug_field="name", queryset=Section.objects.all(), required=False
    )
    question_answer_options = AnswerOptionsStudentSerializer(many=True)
    question_images = QuestionImageSerializer(
        many=True, read_only=True, source="question_question_images"
    )

    class Meta:
        model = Question
        fields = [
            "id",
            "question_text",
            "question_text_latex",
            "question_images",
            "subject",
            "section",
            "marks",
            "has_child",
            "parent",
            "question_answer_options",
            "children",
        ]

    def get_children(self, obj):
        """
        Recursively serialize child questions, ensuring to pass the request context.
        """
        if hasattr(obj, "parent_question"):
            children = obj.parent_question.all()
            if children.exists():
                # Pass the context explicitly to the nested serializer
                return QuestionSerializer(children, many=True).data
        return None


class DocumentedQuestionSerializer(serializers.ModelSerializer):
    question_answer_options = AnswerOptionsSerializer(many=True, write_only=True)
    question_solution = SolutionSerializer(write_only=True)

    class Meta:
        model = Question
        exclude = [
            "subject",
            "section",
            "has_child",
            "parent",
        ]


class CreateQuestionSerializer(serializers.ModelSerializer):
    question_answer_options = AnswerOptionsSerializer(many=True, required=False)
    question_solution = SolutionSerializer(required=False)
    question_set_id = serializers.IntegerField(write_only=True)
    question_images = serializers.ListField(
        required=False,
        child=serializers.CharField(allow_blank=True, required=False),
        write_only=True,
    )

    class Meta:
        model = Question
        fields = [
            "parent",
            "question_text",
            "question_text_latex",
            "question_images",
            "subject",
            "section",
            "marks",
            "has_child",
            "question_answer_options",
            "question_solution",
            "question_set_id",
        ]

    def validate_question_answer_options(self, value):
        """
        Check if more than one AnswerOption is marked as correct.
        """
        correct_count = sum(1 for option in value if option.get("is_correct", False))
        if correct_count > 1:
            raise ValidationError("Cannot have more than one option marked as correct")
        return value

    def validate(self, validated_data):
        """
        Checks if the child question has required fields.
        Raises exception when a child question has 'has_child' as true.
        """
        if (
            "question_text" not in validated_data
            and "question_images" not in validated_data
        ):
            raise ValidationError("Question text or question image must be provdided.")
        if validated_data.get("parent"):
            if validated_data.get("has_child") is True:
                raise ValidationError(
                    "Child quesiton cannot have other child questions."
                )
            if (
                "question_answer_options" not in validated_data
                or "question_solution" not in validated_data
            ):
                raise ValidationError(
                    "Question answer option and question solution both must be provided."
                )
            question_solution = validated_data.get("question_solution")
            if question_solution:
                if (
                    "description" not in question_solution
                    and "uploaded_solution_images" not in question_solution
                ):
                    raise ValidationError(
                        "Question solution description or image must be provided."
                    )
            else:
                raise ValidationError("Question solution must be provided.")
        if validated_data.get("question_answer_options"):
            for answer_data in validated_data.get("question_answer_options"):
                if (
                    "answer_text" not in answer_data
                    and "answer_option_images" not in answer_data
                ):
                    raise ValidationError(
                        "Answer text or answer image must be provided."
                    )

        return validated_data

    @transaction.atomic
    def create(self, validated_data):
        answer_options_data = validated_data.pop("question_answer_options", [])
        solution_data = validated_data.pop("question_solution", None)
        question_set_id = validated_data.pop("question_set_id", None)
        uploaded_question_images = validated_data.pop("question_images", [])

        section = validated_data.get("section")
        marks = validated_data.get("marks")
        admission_test = section.admission_test
        admission_test_full_marks = admission_test.full_marks

        section_qs = Section.objects.filter(admission_test=admission_test).order_by(
            "id"
        )
        # queryset to get the marks of each question in the given question set's sections
        question_marks_qs = list(
            Question.objects.prefetch_related("question_question_set_question")
            .filter(
                question_question_set_question__question_set=question_set_id,
                section__in=section_qs,
            )
            .exclude(marks__isnull=True)
            .values_list("marks", flat=True)
        )
        question_marks_qs.append(marks)
        current_total_marks = sum(question_marks_qs)

        if current_total_marks > admission_test_full_marks:
            raise ValidationError(
                {
                    "message": f"Current total marks exceeds the full marks ({admission_test_full_marks})"
                }
            )

        question = Question.objects.create(**validated_data)

        # saving images for questions
        if uploaded_question_images != []:
            for image in uploaded_question_images:
                question_image = decode_base64_image(image, "question")
                QuestionImages.objects.create(question=question, image=question_image)

        for answer_option in answer_options_data:
            answer_option.get("answer_text", None)
            answer_options_image = answer_option.pop("answer_option_images", [])
            answer_option_object = AnswerOptions.objects.create(
                question=question, **answer_option
            )
            if answer_options_image != []:
                for image in answer_options_image:
                    decoded_answer_option_image = decode_base64_image(
                        image, "answer_options"
                    )
                    AnswerOptionsImages.objects.create(
                        answer_option=answer_option_object,
                        image=decoded_answer_option_image,
                    )
        # Adding solution_data
        if solution_data:
            solution_data.get("description")
            solution_images = solution_data.pop("uploaded_solution_images", [])
            solution = Solution.objects.create(question=question, **solution_data)

            if solution_images != []:
                for image in solution_images:
                    decoded_image = decode_base64_image(image, "solution")
                    SolutionImages.objects.create(
                        solution=solution, image=decoded_image
                    )

        # Adding question to question set
        if question_set_id:
            question_set = QuestionSet.objects.get(pk=question_set_id)
            QuestionSetQuestion.objects.create(
                question_set=question_set, question=question
            )
        return question

    @transaction.atomic
    def update(self, instance, validated_data):
        admission_test_full_marks = instance.section.admission_test.full_marks
        instance.question_text = validated_data.get(
            "question_text", instance.question_text
        )
        marks = validated_data.get("marks", instance.marks)
        # Ensure non-editable fields are not accidentally updated by removing them from validated_data
        validated_data.pop("subject", None)
        validated_data.pop("section", None)
        validated_data.pop("has_child", None)
        validated_data.pop("question_set_id", None)
        question_set_id = instance.question_question_set_question.values_list(
            "question_set_id", flat=True
        )[0]

        # queryset to get the marks of each question in the given question set's sections
        # while also excluding the instance's marks
        section_qs = Section.objects.filter(
            admission_test=instance.section.admission_test
        ).order_by("id")
        question_marks_qs = list(
            Question.objects.prefetch_related("question_question_set_question")
            .filter(
                question_question_set_question__question_set=question_set_id,
                section__in=section_qs,
            )
            .exclude(Q(id=instance.id) | Q(marks__isnull=True))
            .values_list("marks", flat=True)
        )
        question_marks_qs.append(marks)
        current_total_marks = sum(question_marks_qs)

        if current_total_marks > admission_test_full_marks:
            raise ValidationError(
                {
                    "message": f"Current total marks exceeds the full marks ({admission_test_full_marks})"
                }
            )
        instance.marks = marks
        instance.save()

        # Handle Question Images: Append new images to existing ones
        uploaded_question_images = validated_data.pop("question_images", [])
        for image_data in uploaded_question_images:
            decoded_image = decode_base64_image(image_data, "question")
            QuestionImages.objects.create(question=instance, image=decoded_image)

        # Handle Solution: Check for existence and update instead of deleting
        solution_data = validated_data.pop("question_solution", None)
        if solution_data:
            solution_images = solution_data.pop("uploaded_solution_images", [])
            solution, created = Solution.objects.get_or_create(
                question=instance, defaults=solution_data
            )
            if not created:
                # If not created, it means it exists and we are updating
                for attr, value in solution_data.items():
                    setattr(solution, attr, value)
                solution.save()

            # Handle Solution Images separately
            for image_data in solution_images:
                decoded_image = decode_base64_image(image_data, "solution")
                SolutionImages.objects.create(solution=solution, image=decoded_image)

        # Handle Answer Options: Assume we are adding new ones
        # or updating existing based on some identifier if available
        answer_options_data = validated_data.pop("question_answer_options", [])

        # Collect IDs from the incoming data where they are provided
        incoming_ids = {ao.get("id") for ao in answer_options_data if ao.get("id")}
        print(f"Incoming IDs: {incoming_ids}")

        # Then, update existing or create new answer options
        for answer_option_data in answer_options_data:
            answer_option_images = answer_option_data.pop("answer_option_images", [])
            answer_option_id = answer_option_data.pop("id", None)

            if answer_option_id:
                # If an ID is provided, update the existing entry
                answer_option, created = AnswerOptions.objects.update_or_create(
                    question=instance, id=answer_option_id, defaults=answer_option_data
                )
            else:
                # If no ID is provided, create a new entry
                answer_option = AnswerOptions.objects.create(
                    question=instance, **answer_option_data
                )

            # Handle each answer option's images
            for image_data in answer_option_images:
                decoded_image = decode_base64_image(image_data, "answer_options")
                AnswerOptionsImages.objects.create(
                    answer_option=answer_option, image=decoded_image
                )

        return instance


class QuestionSetSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionSet
        fields = ["id", "name", "code", "admission_test"]


class SectionSerializer(serializers.ModelSerializer):
    question_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Section
        fields = [
            "id",
            "name",
            "code",
            "description",
            "admission_test",
            "question_count",
        ]


class BookmarkQuestionSerializer(serializers.ModelSerializer):
    question_detail = QuestionDetailSerializer(read_only=True, source="question")

    class Meta:
        model = BookmarkQuestion
        fields = ["id", "question", "user", "question_detail"]

        extra_kwargs = {"user": {"read_only": True}, "question": {"write_only": True}}

    def validate(self, attrs):
        user = self.context["user"]
        question = attrs.get("question")
        if BookmarkQuestion.objects.filter(user=user, question=question).exists():
            raise ValidationError("Question is already bookmarked.")
        return attrs

    def create(self, validated_data):
        user = self.context["user"]
        question = validated_data.get("question")
        return BookmarkQuestion.objects.create(user=user, question=question)


class QuestionSetQuestionSerializer(serializers.ModelSerializer):
    section = serializers.IntegerField(write_only=True, required=True)

    class Meta:
        model = QuestionSetQuestion
        fields = ["id", "question_set", "question", "section"]

    def validate(self, data):
        section_id = data.get("section")
        question_set_id = data.get("question_set")
        question = data.get("question")
        section_qs = Section.objects.all()
        section = get_or_not_found(section_qs, id=section_id)
        admission_test_full_marks = section.admission_test.full_marks
        marks = question.marks

        question_marks_qs = list(
            Question.objects.prefetch_related("question_question_set_question")
            .filter(
                question_question_set_question__question_set=question_set_id,
                section=section,
            )
            .exclude(marks__isnull=True)
            .values_list("marks", flat=True)
        )
        question_marks_qs.append(marks)
        current_total_marks = sum(question_marks_qs)

        if current_total_marks > admission_test_full_marks:
            raise ValidationError(
                {
                    "message": f"Current total marks exceeds the full marks ({admission_test_full_marks})"
                }
            )

        return data

    def create(self, validated_data):
        validated_data.pop("section")
        return super().create(validated_data)

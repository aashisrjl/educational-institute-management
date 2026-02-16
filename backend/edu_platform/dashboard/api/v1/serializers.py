from collections import defaultdict

from django.contrib.auth import get_user_model
from django.db.models import Count, F, Q
from django.utils import timezone
from rest_framework import serializers

from edu_platform.ask_and_answer.api.v1.serializers import AskAndAnswerSerializer
from edu_platform.ask_and_answer.models import AskAndAnswer
from edu_platform.college.models import College
from edu_platform.common.api.v1.serializers import ApplyRequestSerializer
from edu_platform.common.models import ApplyRequest, ClaimRequest
from edu_platform.core.models import AppVersion
from edu_platform.course.models import Course
from edu_platform.entrance.models import AdmissionTest
from edu_platform.exam.api.v1.serializers import ExamSerializer
from edu_platform.exam.models import Exam, ExamRequest
from edu_platform.mock_test.models import MockTest
from edu_platform.rating.models import UserRating
from edu_platform.scholarship.api.v1.serializers import ScholarshipRequestSerializer
from edu_platform.scholarship.models import ScholarshipRequest
from edu_platform.school.models import School
from edu_platform.student.models import StudentProfile

User = get_user_model()


class AdminDashboardSerializer(serializers.Serializer):
    active_students_count = serializers.SerializerMethodField(
        "get_active_students_count"
    )
    total_college_count = serializers.SerializerMethodField("get_total_college_count")
    total_school_count = serializers.SerializerMethodField("get_total_school_count")
    total_course_count = serializers.SerializerMethodField("get_total_course_count")
    # claim_requests = serializers.SerializerMethodField("get_claim_requests")
    type_exam_count = serializers.SerializerMethodField("get_type_exam_count")
    mock_exam_count = serializers.SerializerMethodField("get_mock_exam_count")
    admission_test_count = serializers.SerializerMethodField("get_admission_test_count")
    # pending_examination_approval = serializers.SerializerMethodField(
    #     "get_pending_examination_approval"
    # )

    class Meta:
        fields = (
            "active_students_count",
            "total_college_count",
            "total_school_count",
            "total_course_count",
            # "claim_requests",
            "get_type_exam_count",
            "mock_exam_count",
            "admission_test_count",
            "examination_approval",
            "askandanswer_by_college",
            "upcoming_exam_admission_test",
        )

    def get_active_students_count(self, obj):
        return StudentProfile.objects.all().count()

    def get_total_college_count(self, obj):
        return College.objects.all().count()

    def get_total_school_count(self, obj):
        return School.objects.all().count()

    def get_total_course_count(self, obj):
        return Course.objects.all().count()

    def get_claim_requests(self, obj):
        return ClaimRequest.objects.all().values()

    def get_askandanswer_by_college(self, obj):
        organized_data = defaultdict(list)

        colleges = {college.id: college.name for college in College.objects.all()}

        ask_and_answers = AskAndAnswer.objects.filter(entity_type="college")

        for item in ask_and_answers:
            college_name = colleges.get(item.entity_id)
            if college_name:
                serialized_item = AskAndAnswerSerializer(item).data
                organized_data[college_name].append(serialized_item)

        return dict(organized_data)

    def get_type_exam_count(self, obj):
        physical = Exam.objects.filter(type="ph").count()
        online = Exam.objects.filter(type="on").count()
        exam_data = {"physical": physical, "online": online}
        return exam_data

    def get_mock_exam_count(self, obj):
        return MockTest.objects.all().count()

    def get_admission_test_count(self, obj):
        return AdmissionTest.objects.all().count()

    def get_upcoming_exam_admission_test(self, obj):
        current_datetime = timezone.localtime()
        current_date = current_datetime.date()
        current_time = current_datetime.time()
        request = self.context["request"]
        organized_data = defaultdict(list)
        admission_tests = {
            admission_test.id: admission_test.name
            for admission_test in AdmissionTest.objects.all()
        }
        upcoming_exams = Exam.objects.filter(
            Q(date__gt=current_date) | Q(date=current_date, end_time__gt=current_time)
        )
        for exam in upcoming_exams:
            admission_test_name = admission_tests.get(exam.admission_test.id)
            if admission_test_name:
                # request needs to be changed
                serialized_data = ExamSerializer(
                    exam, context={"request": request}
                ).data
                organized_data[admission_test_name].append(serialized_data)
        return dict(organized_data)

    # Examination Approval
    def get_pending_examination_approval(self, obj):
        current_datetime = timezone.localtime()
        current_date = current_datetime.date()
        current_time = current_datetime.time()
        exam = (
            ExamRequest.objects.select_related("exam")
            .filter(
                Q(exam__date__gt=current_date)
                | Q(exam__date=current_date, exam__start_time__gt=current_time),
                is_approved="pe",
                is_active=True,
            )
            .values("exam__name")
            .annotate(pending_count=Count("id"))
            .order_by("exam__name")
        ).values("exam__id", "exam__name", "pending_count")
        return list(exam)[:5]


class RecentRegisteredStudentsSerializer(serializers.ModelSerializer):
    email = serializers.SerializerMethodField("get_user_email")

    class Meta:
        model = StudentProfile
        fields = [
            "email",
            "full_name",
            "address",
            "profile_picture",
            "education_level",
            "user_education",
            "phone_number",
            "created_at",
        ]

    def get_user_email(self, instance):
        return instance.user.email


class AppVersionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AppVersion
        fields = [
            "id",
            "version_name",
            "version_number",
            "platform",
            "is_hard_update",
            "created_at",
        ]


class CollegeDashboardSerializer(serializers.Serializer):
    total_view_count = serializers.SerializerMethodField("get_total_view_count")
    average_rating_count = serializers.SerializerMethodField("get_average_rating_count")
    scholarship_count = serializers.SerializerMethodField("get_scholarship_count")
    total_apply_request_count = serializers.SerializerMethodField(
        "get_total_apply_request_count"
    )
    pending_reply_ask_and_answer_qna = serializers.SerializerMethodField(
        "get_pending_reply_ask_and_answer_qna"
    )
    apply_request = serializers.SerializerMethodField("get_apply_request")
    scholarship = serializers.SerializerMethodField("get_scholarship")

    class Meta:
        fields = (
            "total_view_count",
            "average_rating_count",
            "pending_scholarship_count",
            "total_apply_request_count",
            "pending_reply_ask_and_answer_qna",
            "apply_request",
            "scholarship",
        )

    def get_total_view_count(self, obj):
        college_id = self.context.get("college_id")
        college = (
            College.objects.select_related("college_detail")
            .annotate(view_count=F("college_detail__view_count"))
            .get(id=college_id)
        )
        return college.view_count

    def get_average_rating_count(self, obj):
        college_id = self.context.get("college_id")
        average_rating = UserRating.overall_average("college", college_id)
        return round(average_rating, 1)

    def get_scholarship_count(self, obj):
        college_id = self.context.get("college_id")
        return ScholarshipRequest.objects.filter(
            scholarship__entity_type="college",
            scholarship__entity_id=college_id,
            status="pending",
        ).count()

    def get_total_apply_request_count(self, obj):
        college_id = self.context.get("college_id")
        return ApplyRequest.objects.filter(
            entity_id=college_id, entity_type="college"
        ).count()

    def scholarship_application_request_month_year(self, obj):
        pass

    def get_pending_reply_ask_and_answer_qna(self, obj):
        return AskAndAnswer.objects.filter(
            answer_text__isnull=True,
            entity_id=self.context.get("college_id"),
            entity_type="college",
        ).values()

    def get_apply_request(self, obj):
        college_id = self.context.get("college_id")
        apply_requests = ApplyRequest.objects.filter(
            entity_id=college_id, entity_type="college"
        )
        serializers = ApplyRequestSerializer(
            apply_requests, many=True, context=self.context
        )
        return serializers.data

    def get_scholarship(self, obj):
        college_id = self.context.get("college_id")
        scholarship_requests = ScholarshipRequest.objects.filter(
            scholarship__entity_type="college", scholarship__entity_id=college_id
        )
        serializers = ScholarshipRequestSerializer(
            scholarship_requests, many=True, context=self.context
        )
        return serializers.data


class SchoolDashboardSerializer(serializers.Serializer):
    total_view_count = serializers.SerializerMethodField("get_total_view_count")
    average_rating_count = serializers.SerializerMethodField("get_average_rating_count")
    scholarship_count = serializers.SerializerMethodField("get_scholarship_count")
    total_apply_request_count = serializers.SerializerMethodField(
        "get_total_apply_request_count"
    )
    pending_reply_ask_and_answer_qna = serializers.SerializerMethodField(
        "get_pending_reply_ask_and_answer_qna"
    )
    apply_request = serializers.SerializerMethodField("get_apply_request")
    scholarship = serializers.SerializerMethodField("get_scholarship")

    class Meta:
        fields = (
            "total_view_count",
            "average_rating_count",
            "pending_scholarship_count",
            "total_apply_request_count",
            "pending_reply_ask_and_answer_qna",
            "apply_request",
            "scholarship",
        )

    def get_total_view_count(self, obj):
        school_id = self.context.get("school_id")
        school = (
            School.objects.select_related("school_detail")
            .annotate(view_count=F("school_detail__view_count"))
            .get(id=school_id)
        )
        return school.view_count

    def get_average_rating_count(self, obj):
        school_id = self.context.get("school_id")
        average_rating = UserRating.overall_average("school", school_id)
        return round(average_rating, 1)

    def get_scholarship_count(self, obj):
        school_id = self.context.get("school_id")
        return ScholarshipRequest.objects.filter(
            scholarship__entity_type="college",
            scholarship__entity_id=school_id,
            status="pending",
        ).count()

    def get_total_apply_request_count(self, obj):
        school_id = self.context.get("school_id")
        return ApplyRequest.objects.filter(
            entity_id=school_id, entity_type="school"
        ).count()

    def scholarship_application_request_month_year(self, obj):
        pass

    def get_pending_reply_ask_and_answer_qna(self, obj):
        return AskAndAnswer.objects.filter(
            answer_text__isnull=True, entity_type="school"
        ).values()

    def get_apply_request(self, obj):
        school_id = self.context.get("school_id")
        apply_requests = ApplyRequest.objects.filter(
            entity_id=school_id, entity_type="school"
        )
        serializer = ApplyRequestSerializer(
            apply_requests, many=True, context=self.context
        )
        return serializer.data

    def get_scholarship(self, obj):
        school_id = self.context.get("school_id")
        scholarship_requests = ScholarshipRequest.objects.filter(
            scholarship__entity_type="school", scholarship__entity_id=school_id
        )
        serializers = ScholarshipRequestSerializer(
            scholarship_requests, many=True, context=self.context
        )
        return serializers.data


class PopularCourseSerializer(serializers.Serializer):
    classification_id = serializers.IntegerField()
    value = serializers.IntegerField()
    name = serializers.CharField()


class AdminDashboardExamApprovalSerialier(serializers.Serializer):
    exam_id = serializers.IntegerField(source="exam__id")
    exam_name = serializers.CharField(source="exam__name")
    pending_count = serializers.IntegerField()

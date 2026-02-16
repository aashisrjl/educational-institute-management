import calendar
from collections import defaultdict
from datetime import timedelta

from django.db.models import Count, Q
from django.utils import timezone
from django.utils.dateparse import parse_date
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.college.api.v1.filters import CollegeFilter
from edu_platform.college.api.v1.serializers import CollegeSerializer
from edu_platform.college.models import College
from edu_platform.common.models import ApplyRequest
from edu_platform.core.models import AppVersion
from edu_platform.core.utils import get_or_not_found
from edu_platform.course.api.v1.filters import CourseFilter
from edu_platform.course.api.v1.serializers import CourseSerializer
from edu_platform.course.models import Course
from edu_platform.dashboard.api.v1.serializers import (
    AdminDashboardExamApprovalSerialier,
    AdminDashboardSerializer,
    AppVersionSerializer,
    CollegeDashboardSerializer,
    PopularCourseSerializer,
    RecentRegisteredStudentsSerializer,
    SchoolDashboardSerializer,
)
from edu_platform.exam.models import ExamRequest
from edu_platform.scholarship.models import ScholarshipRequest
from edu_platform.school.api.v1.filters import SchoolFilter
from edu_platform.school.api.v1.serializers import SchoolSerializer
from edu_platform.school.models import School
from edu_platform.student.models import StudentProfile
from edu_platform.university.api.v1.filters import UniversityFilter
from edu_platform.university.api.v1.serializers import UniversitySerializer
from edu_platform.university.models import University
from edu_platform.users.mixins import CheckModulePermissionMixin


class DashboardView(CheckModulePermissionMixin, APIView):
    serializer_class = AdminDashboardSerializer
    permission_classes = []

    @extend_schema(
        operation_id="API to get dashboard data",
        description="""
    This api is to retrieve all the data which are required in dashboard of CMS.
                   """,
        request=AdminDashboardSerializer,
        responses=AdminDashboardSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admin_dashboard"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = AdminDashboardSerializer(
            request.data, context={"request": request}
        )
        return Response(
            {
                "message": "Dashboard data retireved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class RecentRegisteredStudentsView(APIView):
    serializer_class = RecentRegisteredStudentsSerializer
    permission_classes = []

    def get_queryset(self, start_date=None, end_date=None):
        """
        This method returns a queryset of the 10 most recently registered students,
        optionally filtering by a date range if start_date and end_date are provided.
        """
        queryset = StudentProfile.objects.all().order_by("-created_at")
        if start_date and end_date:
            queryset = queryset.filter(
                Q(created_at__date__gte=start_date) & Q(created_at__date__lte=end_date)
            )
        return queryset[:10]

    @extend_schema(
        operation_id="API to get students in CMS dashboard",
        description="This API retrieves the 10 most recently registered students in the CMS dashboard",
        responses={200: RecentRegisteredStudentsSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="start_date",
                description="Filter for the start date of registration.",
                required=False,
                type=OpenApiTypes.DATE,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="end_date",
                description="Filter for the end date of registration.",
                required=False,
                type=OpenApiTypes.DATE,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        """
        Handles GET requests to retrieve the most recently registered students.
        """
        start_date = request.query_params.get("start_date")
        end_date = request.query_params.get("end_date")

        if start_date:
            start_date = parse_date(start_date)
            if start_date is None:
                raise ValidationError({"start_date": "Invalid date format."})
        if end_date:
            end_date = parse_date(end_date)
            if end_date is None:
                raise ValidationError({"end_date": "Invalid date format."})
        if start_date and end_date and start_date > end_date:
            raise ValidationError({"time_issue": "Start date must be before end date."})

        queryset = self.get_queryset(start_date, end_date)
        serializer = self.serializer_class(queryset, many=True)
        return Response(
            {
                "message": "Recent registered students retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class AppVersionAPIView(APIView):
    serializer_class = AppVersionSerializer
    permission_classes = []

    @extend_schema(
        operation_id="API to get APP versions",
        description="This API retrieves the list of app versions.",
        parameters=[
            OpenApiParameter(
                name="current_version",
                type=OpenApiTypes.FLOAT,
                location=OpenApiParameter.QUERY,
                required=True,
                description="Current version of the app",
            ),
            OpenApiParameter(
                name="platform",
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
                required=True,
                description="Platform (iOS or Android)",
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        current_version = float(request.query_params.get("current_version"))
        platform = request.query_params.get("platform")

        # Get all versions for the given platform
        app_versions = AppVersion.objects.filter(platform=platform).order_by(
            "-version_number"
        )

        if not app_versions.exists():
            return Response(
                {"message": "No versions found for the specified platform."},
                status=status.HTTP_404_NOT_FOUND,
            )

        latest_version = app_versions.first()

        # Check if the current version matches the latest version
        if current_version >= latest_version.version_number:
            return Response(
                {"update": "not_required"},
                status=status.HTTP_200_OK,
            )

        # Check for greater versions
        greater_versions = app_versions.filter(version_number__gt=current_version)

        # Check for hard update required
        if greater_versions.filter(is_hard_update=True).exists():
            return Response(
                {"update": "hard_update"},
                status=status.HTTP_200_OK,
            )

        # If there are greater versions but no hard update
        if greater_versions.exists():
            return Response(
                {"update": "soft_update"},
                status=status.HTTP_200_OK,
            )

        # Default case (should not hit here if logic is correct)
        return Response(
            {"message": "No update required", "update": "No update"},
            status=status.HTTP_200_OK,
        )


class CollegeDashboardView(APIView):
    @extend_schema(
        operation_id="API to get college dashboard data",
        description="""
    This api is to retrieve all the data which are required in dashboard of College CMS.
                   """,
        request=CollegeDashboardSerializer,
        responses=CollegeDashboardSerializer,
    )
    def get(self, request, slug, *args, **kwargs):
        college = get_or_not_found(College.objects.all(), slug=slug)
        serializer = CollegeDashboardSerializer(
            request.data, context={"college_id": college.id}
        )
        return Response(
            {
                "message": "College dashboard data retireved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class SchoolDashboardView(APIView):
    @extend_schema(
        operation_id="API to get school dashboard data",
        description="""
    This api is to retrieve all the data which are required in dashboard of School CMS.
                   """,
        request=SchoolDashboardSerializer,
        responses=SchoolDashboardSerializer,
    )
    def get(self, request, slug, *args, **kwargs):
        school = get_or_not_found(School.objects.all(), slug=slug)
        serializer = SchoolDashboardSerializer(
            request.data, context={"school_id": school.id}
        )
        return Response(
            {
                "message": "School dashboard data retireved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CoursePopularityView(APIView):
    @extend_schema(
        operation_id="API to get popular courses for a college",
        description="This api is to retrieve all the data of popular courses for a colleg",
        responses=PopularCourseSerializer,
    )
    def get(self, request, slug, year, format=None):
        college = get_or_not_found(College.objects.all(), slug=slug)
        start_date = parse_date(f"{year}-01-01")
        end_date = parse_date(f"{year}-12-31")

        popular_courses = (
            ApplyRequest.objects.filter(
                entity_type="college",
                entity_id=college.id,
                created_at__range=(start_date, end_date),
            )
            .values("classification_id")
            .annotate(value=Count("id"))
            .order_by("-value")[:3]
        )

        course_ids = [course["classification_id"] for course in popular_courses]
        courses = Course.objects.filter(id__in=course_ids).values("id", "name")
        course_dict = {course["id"]: course["name"] for course in courses}

        for course in popular_courses:
            course["name"] = course_dict.get(
                course["classification_id"], "Unknown Course"
            )

        serializer = PopularCourseSerializer(popular_courses, many=True)
        return Response({"data": serializer.data}, status=status.HTTP_200_OK)


class StudentProfileCountView(APIView):
    @extend_schema(
        operation_id="API to get student count",
        description="""
    This api retrive student count.
                   """,
        parameters=[
            OpenApiParameter(
                name="period",
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
                required=True,
                description="period",
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        period = request.query_params.get("period", "weekly")
        now = timezone.now()
        if period == "weekly":
            end_date = now
            start_date = end_date - timedelta(days=6)
            student_profiles = StudentProfile.objects.filter(
                created_at__range=[start_date, end_date]
            )
            data = defaultdict(int)
            for profile in student_profiles:
                data[profile.created_at.strftime("%A")] += 1

            # Create a list of days starting from today and going back 6 days
            ordered_days = [(now - timedelta(days=i)).strftime("%A") for i in range(7)]
            ordered_days.reverse()  # Reverse the order of the days

            result = {day: data[day] for day in ordered_days}
        elif period == "monthly":
            start_date = now.replace(month=1, day=1)
            end_date = now.replace(month=12, day=31)
            student_profiles = StudentProfile.objects.filter(created_at__year=now.year)
            months = list(calendar.month_name)[1:]  # January to December
            data = defaultdict(int)
            for profile in student_profiles:
                data[profile.created_at.strftime("%B")] += 1
            result = {month: data[month] for month in months}

        elif period == "yearly":
            start_year = now.year - 9
            end_year = now.year
            student_profiles = StudentProfile.objects.filter(
                created_at__year__range=[start_year, end_year]
            )
            years = range(start_year, end_year + 1)
            data = defaultdict(int)
            for profile in student_profiles:
                data[profile.created_at.year] += 1
            result = {year: data[year] for year in years}

        else:
            return Response(
                {"error": "Invalid period specified"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {"message": "Count fetched successfully!", "data": result},
            status=status.HTTP_200_OK,
        )


class ApplyRequestScholorshipCount(APIView):
    @extend_schema(
        operation_id="API to get counts of scholarship requests and apply requests",
        description="""
        This API retrieves counts of scholarship requests and apply requests.
        """,
        parameters=[
            OpenApiParameter(
                name="period",
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
                required=True,
                description="period",
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        period = request.query_params.get("period", "weekly")
        now = timezone.now()

        def get_counts(queryset, date_format):
            data = defaultdict(int)
            for item in queryset:
                data[item.created_at.strftime(date_format)] += 1
            return data

        if period == "weekly":
            end_date = now
            start_date = end_date - timedelta(days=6)
            date_format = "%A"

            # Create a list of days starting from today and going back 6 days
            days = [(now - timedelta(days=i)).strftime("%A") for i in range(7)]
            days.reverse()

        elif period == "monthly":
            start_date = now.replace(day=1)
            end_date = now.replace(day=calendar.monthrange(now.year, now.month)[1])
            date_format = "%B"
            days = list(calendar.month_name)[1:]  # January to December

        elif period == "yearly":
            start_date = now.replace(month=1, day=1)
            end_date = now.replace(month=12, day=31)
            date_format = "%Y"
            days = range(now.year - 9, now.year + 1)  # Last 10 years

        elif period == "decade":
            start_year = now.year - 9
            end_year = now.year
            date_format = "%Y"
            days = range(start_year, end_year + 1)

        else:
            return Response(
                {"error": "Invalid period specified"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        scholarship_requests = ScholarshipRequest.objects.filter(
            created_at__range=[start_date, end_date],
        )
        apply_requests = ApplyRequest.objects.filter(
            created_at__range=[start_date, end_date]
        )

        scholarship_request_counts = get_counts(scholarship_requests, date_format)
        apply_request_counts = get_counts(apply_requests, date_format)

        result = []
        for day in days:
            result.append(
                {
                    "name": day if isinstance(day, str) else str(day),
                    "scholarshipRequest": scholarship_request_counts[day],
                    "admissionRequest": apply_request_counts[day],
                }
            )

        return Response(
            {"message": "Counts fetched successfully!", "data": result},
            status=status.HTTP_200_OK,
        )


class EntitySearchView(APIView):
    permission_classes = []
    filter_backends = [DjangoFilterBackend]

    @extend_schema(
        operation_id="API to get a list of data as per entity type on landing page",
        description="""
        This API retrives the list of data as per entity type that is provided in the url.
        """,
        summary="EP-SearchEntity-01",
        parameters=[
            OpenApiParameter(
                name="name",
                description="Name of the entity",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, entity_type):
        if entity_type == "school":
            queryset = School.objects.all()
            filtered_data = SchoolFilter(request.GET, queryset)
            serializer = SchoolSerializer(filtered_data.qs, many=True)
            return Response(
                {
                    "message": "Schools retrieved successfully.",
                    "data": serializer.data,
                }
            )

        elif entity_type == "college":
            queryset = College.objects.all()
            filtered_data = CollegeFilter(request.GET, queryset)
            serializer = CollegeSerializer(filtered_data.qs, many=True)
            return Response(
                {
                    "message": "Colleges retrieved successfully.",
                    "data": serializer.data,
                }
            )

        elif entity_type == "university":
            queryset = University.objects.all()
            filtered_data = UniversityFilter(request.GET, queryset)
            serializer = UniversitySerializer(filtered_data.qs, many=True)
            return Response(
                {
                    "message": "Universities retrieved successfully.",
                    "data": serializer.data,
                }
            )

        elif entity_type == "course":
            queryset = Course.objects.all()
            filtered_data = CourseFilter(request.GET, queryset)
            serializer = CourseSerializer(filtered_data.qs, many=True)
            return Response(
                {
                    "message": "Courses retrieved successfully.",
                    "data": serializer.data,
                }
            )

        else:
            return Response(
                {"message": "Invalid entity type"}, status=status.HTTP_400_BAD_REQUEST
            )


class AdminDashboardExamApprovalView(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API to get requests made by student for live exams",
        description="""
        This API retrieves the requests made by student for live exams.
        """,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admin_dashboard"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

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
        ).values("exam__id", "exam__name", "pending_count")[:5]
        serializer = AdminDashboardExamApprovalSerialier(exam, many=True)
        return Response(
            {
                "message": "Exam Approval retrieved successfully.",
                "data": serializer.data,
            }
        )

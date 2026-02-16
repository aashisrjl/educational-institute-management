from django.db.models import Q
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import filters, status
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.generics import GenericAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.ask_and_answer.api.v1.serializers import FAQSerializer
from edu_platform.ask_and_answer.models import FAQ
from edu_platform.college.models import College, CollegeUniversity
from edu_platform.common.api.v1.serializers import SiteTitleContentSerializer
from edu_platform.common.models import SiteTitleContent
from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.course.api.v1.filters import CourseFilter
from edu_platform.course.api.v1.serializers import (
    CompareCourseDetailsSerializer,
    CourseSerializer,
    CourseTitleContentSerializer,
    JobProspectusSerializer,
    SyllabusDetailSerializer,
    SyllabusSerializer,
)
from edu_platform.course.models import (
    Course,
    CourseTitleContent,
    JobProspectus,
    Syllabus,
    SyllabusDetail,
)
from edu_platform.users.mixins import CheckModulePermissionMixin
from edu_platform.users.model_choices import WorkSpaceChoices


class CourseListCreateView(CheckModulePermissionMixin, APIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = CourseFilter
    search_fields = ["name", "code", "university"]
    pagination_class = CustomPageNumberPagination
    permission_classes = []

    @extend_schema(
        operation_id="API To GET Courses",
        description="""
        This API is to retrieve the list of all courses.
        """,
        request=CourseSerializer,
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the courses",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the course",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="code",
                description="Code of the course",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="university",
                description="University offering the course",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="education_level",
                description="Education level to filter the course by.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="course_type",
                description="Type can either be cms, master_data, lms or admission_test",
                required=True,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="page",
                description="A page number within the paginated result set.",
                required=False,
                type=OpenApiTypes.INT,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="page_size",
                description="Number of results to return per page.",
                required=False,
                type=OpenApiTypes.INT,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request):
        required_permissions = ["read"]
        api_type = request.GET.get("course_type")
        if api_type == "cms":
            # module_code = "course_cms"
            module_code = "cms"
        elif api_type == "master_data":
            # module_code = "course_master_data"
            module_code = "master_data"
        elif api_type == "lms":
            # module_code = "course_lms"
            module_code = "lms"
        elif api_type == "admission_test":
            module_code = "admission_test"
        else:
            raise ValidationError({"message": "Invalid type provided.", "data": []})

        if (
            request.user.is_authenticated
            and request.user.role.workspace != WorkSpaceChoices.STUDENT
        ):
            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        paginator = self.pagination_class()
        courses = Course.objects.all().distinct("id").order_by("id")
        filtered_data = CourseFilter(request.GET, queryset=courses)
        queryset = filtered_data.qs

        search_term = request.GET.get("search", None)
        if search_term:
            queryset = queryset.filter(
                Q(name__icontains=search_term)
                | Q(code__icontains=search_term)
                | Q(university__name__icontains=search_term)
            )
        page = paginator.paginate_queryset(queryset, request)
        if page is not None:
            serializer = CourseSerializer(
                page, many=True, context={"user": request.user}
            )
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "Courses successfully retrieved.",
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )
        serializer = CourseSerializer(
            queryset, many=True, context={"user": request.user}
        )
        return Response(
            {
                "message": "Courses successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Post Course",
        description="""
        This API is to add a course.
        """,
        request=CourseSerializer,
    )
    def post(self, request):
        required_permissions = ["create"]
        # module_code = "course_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = CourseSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Course successfully created.", "data": serializer.data},
                status=status.HTTP_201_CREATED,
            )
        else:
            raise ValidationError(serializer.errors)


class CourseDetailView(CheckModulePermissionMixin, GenericAPIView):
    serializer_class = CourseSerializer
    queryset = Course.objects.all()
    permission_classes = []

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), slug=self.kwargs.get("slug"))
        self.check_object_permissions(self.request, object)
        return object

    @extend_schema(
        operation_id="API To GET a Specific Course",
        description="""
        This API is to get the specific Course based on id provided on the url.
        """,
        request=CourseSerializer,
        parameters=[
            OpenApiParameter(
                name="course_type",
                description="Type can either be lms or master_data",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        api_type = request.GET.get("course_type")
        if api_type == "lms":
            # module_code = "course_lms"
            module_code = "lms"
        else:
            # module_code = "course_master_data"
            module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.get_serializer(
            instance=self.get_object(), context={"user": request.user}
        )
        return Response(
            {
                "message": "Course successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE Course Details",
        description="""
        This API is to update the details of a particular Course based on id provided on the url.
        """,
        request=CourseSerializer,
        parameters=[
            OpenApiParameter(
                name="course_type",
                description="Type can either be lms or master_data",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def patch(self, request, *args, **kwargs):
        api_type = request.GET.get("course_type")
        if api_type == "lms":
            # module_code = "course_lms"
            module_code = "lms"
            required_permissions = ["create"]
        else:
            # module_code = "course_master_data"
            module_code = "master_data"
            required_permissions = ["update"]

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.get_serializer(
            instance=self.get_object(),
            data=request.data,
            partial=True,
            context={"user": request.user},
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "Course updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Remove Particular Course",
        description="""
        This API is to delete the specific Course based on id provided on the url.""",
        request=CourseSerializer,
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["delete"]
        # module_code = "course_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        instance = self.get_object()
        instance.delete()
        return Response(
            {
                "message": "Course deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class CollegeCourseView(APIView):
    queryset = Course.objects.prefetch_related("course_college")

    def get_queryset(self):
        slug = self.kwargs.get("slug")
        college_id = get_entity_from_slug(entity_type="college", slug=slug)
        qs = self.queryset.filter(course_college__college=college_id)
        return qs

    @extend_schema(
        operation_id="API To GET a Course details from a particular College",
        description="""
        This API is to get all the course details based on college id provided on the url.
        """,
        request=CourseSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = CourseSerializer(
            self.get_queryset(), many=True, context={"user": request.user}
        )
        return Response(
            {
                "message": "Course details with chosen college successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CourseUniversityView(APIView):
    queryset = Course.objects.all()

    def get_queryset(self):
        qs = self.queryset.filter(university_id=self.kwargs.get("uni_id"))
        return qs

    @extend_schema(
        operation_id="API To GET a Course details from a particular University",
        description="""
        This API is to get all the course details based on university id provided on the url.
        """,
        request=CourseSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = CourseSerializer(
            self.get_queryset(), many=True, context={"user": request.user}
        )
        return Response(
            {
                "message": "Course details with chosen univeristy successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CourseTitleContentView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    """
    API view to retrieve, update, or crea`te a CourseTitleContent entry based on the code and course ID.
    """

    @extend_schema(
        operation_id="API To get all course title content",
        description="""
        API To get all course title content
        """,
        summary="EP-CourseTitleContent-01",
        request=CourseTitleContentSerializer,
        responses={200: CourseTitleContentSerializer},
    )
    def get(self, request, slug, code, format=None):
        required_permissions = ["read"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        course_title_content = CourseTitleContent.objects.filter(
            code=code, course__slug=slug
        ).first()
        serializer = CourseTitleContentSerializer(course_title_content)
        return Response(
            {
                "message": "Course title content fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To post course title content",
        description="""
        API To post course title content
        """,
        summary="EP-CourseTitleContent-02",
        request=CourseTitleContentSerializer,
        responses={200: CourseTitleContentSerializer},
    )
    def post(self, request, slug, code, format=None):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        course_qs = Course.objects.all()
        course = get_or_not_found(course_qs, slug=slug)
        try:
            course_title_content = get_or_not_found(
                CourseTitleContent.objects.all(), code=code, course_id=course.id
            )
            serializer = CourseTitleContentSerializer(
                course_title_content, data=request.data
            )
            message = "Course title content updated successfully!"
            status_code = status.HTTP_200_OK
        except NotFound:
            serializer = CourseTitleContentSerializer(data=request.data)
            message = "Course title content created successfully!"
            status_code = status.HTTP_201_CREATED

        if serializer.is_valid():
            serializer.save(code=code, course_id=course.id)
            return Response(
                {
                    "message": message,
                    "data": serializer.data,
                },
                status=status_code,
            )

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class JobProspectusDetailView(CheckModulePermissionMixin, APIView):
    """
    API view to retrieve, update, or delete a JobProspectus entry based on its ID.
    """

    def get_queryset(self):
        return JobProspectus.objects.all()

    def get_object(self):
        return get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API to GET a JobProspectus by ID",
        description="This API retrieves a JobProspectus entry based on the provided ID.",
        summary="EP-JobProspectus-03",
        responses={200: JobProspectusSerializer},
    )
    def get(self, request, pk, format=None):
        required_permissions = ["read"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        job_prospectus = self.get_object()
        serializer = JobProspectusSerializer(job_prospectus)
        return Response(
            {
                "message": "Job prospectus details successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to UPDATE (PATCH) a JobProspectus by ID",
        description="This API updates a JobProspectus entry based on the provided ID using PATCH.",
        request=JobProspectusSerializer,
        summary="EP-JobProspectus-04",
        responses={200: JobProspectusSerializer},
    )
    def patch(self, request, pk, format=None):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        job_prospectus = self.get_object()
        serializer = JobProspectusSerializer(
            job_prospectus, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Job prospectus updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        operation_id="API to DELETE a JobProspectus by ID",
        description="This API deletes a JobProspectus entry based on the provided ID.",
        summary="EP-JobProspectus-05",
        responses={204: None},
    )
    def delete(self, request, pk, format=None):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        job_prospectus = self.get_object()
        job_prospectus.delete()
        return Response(
            {"message": "Job prospectus deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class JobProspectusCreateView(CheckModulePermissionMixin, APIView):
    """
    API view to create a new JobProspectus entry.
    """

    @extend_schema(
        operation_id="API to CREATE a new JobProspectus",
        description="This API creates a new JobProspectus entry.",
        summary="EP-JobProspectus-02",
        request=JobProspectusSerializer,
        responses={201: JobProspectusSerializer},
    )
    def post(self, request, format=None):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = JobProspectusSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Job prospectus created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class JobProspectusListView(CheckModulePermissionMixin, APIView):

    """
    API view to get a list of JobProspectus entries.
    """

    @extend_schema(
        operation_id="API to LIST all JobProspectus entries",
        description="This API retrieves a list of all JobProspectus entries as per courses.",
        summary="EP-JobProspectus-01",
        responses={200: JobProspectusSerializer(many=True)},
    )
    def get(self, request, slug, format=None):
        required_permissions = ["read"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        job_prospectus = JobProspectus.objects.filter(course__slug=slug)
        serializer = JobProspectusSerializer(job_prospectus, many=True)
        return Response(
            {
                "message": "Job prospectus list successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CourseAllDetailsView(APIView):
    """
    API view to retrieve all details about a course.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API for course details",
        description="""
            This API is for getting all the details of a course including
            ContentSiteTitle, WhyThisCourse, Criteria, JobProspectus, and FAQ.
        """,
        summary="EP-Course-All-Details-01",
    )
    def get(self, request, *args, **kwargs):
        course_slug = kwargs.get("slug")

        try:
            course = get_or_not_found(Course.objects.all(), slug=course_slug)
        except ValidationError:
            return Response(
                {"detail": "Course with this ID not found!"},
                status=status.HTTP_404_NOT_FOUND,
            )
        course_serializer = CourseSerializer(course, context={"user": request.user})

        # Content Site Title
        site_title = SiteTitleContent.objects.filter(
            entity_id=course.id, entity_type="course"
        ).first()
        site_title_serializer = SiteTitleContentSerializer(site_title)

        # Why This Course
        why_this_course = CourseTitleContent.objects.filter(
            course=course.id, code="why_this_course"
        ).first()
        why_this_course_serializer = CourseTitleContentSerializer(why_this_course)

        # Criteria
        criteria = CourseTitleContent.objects.filter(
            course=course.id, code="criteria"
        ).first()
        criteria_serializer = CourseTitleContentSerializer(criteria)

        # Job Prospectus
        job_prospectus = JobProspectus.objects.filter(course=course.id)
        job_prospectus_serializer = JobProspectusSerializer(job_prospectus, many=True)

        # FAQ
        faq_data = FAQ.objects.filter(entity_id=course.id, entity_type="course")
        faq_serializer = FAQSerializer(faq_data, many=True)

        return Response(
            {
                "message": "Course all details fetched successfully!",
                "data": {
                    "course_data": course_serializer.data,
                    "site_title_content": site_title_serializer.data,
                    "why_this_course": why_this_course_serializer.data,
                    "job_prospectus": job_prospectus_serializer.data,
                    "criteria": criteria_serializer.data,
                    "faq_data": faq_serializer.data,
                },
            },
            status=status.HTTP_200_OK,
        )


class SyllabusListCreateView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    """
    API view to create a new Syllabus entry or get a list of Syllabus entries for a specific course.
    """

    @extend_schema(
        operation_id="API to LIST all Syllabus entries for a course",
        description="This API retrieves a list of all Syllabus entries for a specific course.",
        responses={200: SyllabusSerializer(many=True)},
    )
    def get(self, request, slug, format=None):
        course_qs = Course.objects.all()
        course = get_or_not_found(course_qs, slug=slug)
        syllabus = Syllabus.objects.filter(course_id=course.id).first()
        serializer = SyllabusSerializer(syllabus)
        return Response(
            {
                "message": "Syllabus list for the course successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to CREATE or UPDATE a Syllabus for a course",
        description="This API creates a new Syllabus entry or updates an existing one for a specific course.",
        request=SyllabusSerializer,
        responses={201: SyllabusSerializer},
    )
    def post(self, request, slug, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        course_qs = Course.objects.all()
        course = get_or_not_found(course_qs, slug=slug)
        try:
            syllabus = Syllabus.objects.get(course_id=course.id)
            serializer = SyllabusSerializer(syllabus, data=request.data)
            message = "Syllabus updated successfully for the course."
            status_code = status.HTTP_200_OK
        except Syllabus.DoesNotExist:
            serializer = SyllabusSerializer(data=request.data)
            message = "Syllabus created successfully for the course."
            status_code = status.HTTP_201_CREATED

        if serializer.is_valid():
            serializer.save(course_id=course.id)
            return Response(
                {
                    "message": message,
                    "data": serializer.data,
                },
                status=status_code,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SyllabusDetailEntryView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    """
    API view to retrieve, update, or delete a SyllabusDetail entry based on its ID.
    """

    def get_queryset(self):
        return SyllabusDetail.objects.all()

    def get_object(self, pk):
        return get_or_not_found(self.get_queryset(), id=pk)

    @extend_schema(
        operation_id="API to GET a SyllabusDetail by ID",
        description="This API retrieves a SyllabusDetail entry based on the provided ID.",
        responses={200: SyllabusDetailSerializer},
    )
    def get(self, request, pk, format=None):
        required_permissions = ["read"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        syllabus_detail = self.get_object(pk)
        serializer = SyllabusDetailSerializer(syllabus_detail)
        return Response(
            {
                "message": "SyllabusDetail details successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to UPDATE (PATCH) a SyllabusDetail by ID",
        description="This API updates a SyllabusDetail entry based on the provided ID using PATCH.",
        request=SyllabusDetailSerializer,
        responses={200: SyllabusDetailSerializer},
    )
    def patch(self, request, pk, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        syllabus_detail = self.get_object(pk)
        serializer = SyllabusDetailSerializer(
            syllabus_detail,
            data=request.data,
            partial=True,
            context={"syllabus_detail": syllabus_detail},
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "SyllabusDetail updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        operation_id="API to DELETE a SyllabusDetail by ID",
        description="This API deletes a SyllabusDetail entry based on the provided ID.",
        responses={204: None},
    )
    def delete(self, request, pk, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        syllabus_detail = self.get_object(pk)
        syllabus_detail.delete()
        return Response(
            {"message": "SyllabusDetail deleted successfully."},
            status=status.HTTP_204_NO_CONTENT,
        )


class SyllabusDetailListCreateView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    """
    API view to create a new SyllabusDetail entry or get a list of SyllabusDetail entries.
    """

    @extend_schema(
        operation_id="API to LIST all SyllabusDetail entries",
        description="This API retrieves a list of all SyllabusDetail entries.",
        responses={200: SyllabusDetailSerializer(many=True)},
    )
    def get(self, request, syllabus_id, format=None):
        required_permissions = ["read"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        syllabus_details = SyllabusDetail.objects.filter(syllabus__id=syllabus_id)
        serializer = SyllabusDetailSerializer(syllabus_details, many=True)
        return Response(
            {
                "message": "SyllabusDetail list successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to CREATE a new SyllabusDetail",
        description="This API creates a new SyllabusDetail entry.",
        request=SyllabusDetailSerializer,
        responses={201: SyllabusDetailSerializer},
    )
    def post(self, request, syllabus_id, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = SyllabusDetailSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "SyllabusDetail created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CollegeCourseListView(APIView):

    """
    This API is to fetch all the courses offered by the college as per the requested college id.
    """

    @extend_schema(
        operation_id="API To GET Courses by College",
        description="This API retrieves the list of courses for a specified college.",
        responses=CourseSerializer,
        summary="EP-CoursesCollege-01",
    )
    def get(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        college_id = get_entity_from_slug(entity_type="college", slug=slug)
        college = get_or_not_found(College.objects.all(), id=college_id)
        college_universities = CollegeUniversity.objects.filter(college=college)

        if not college_universities.exists():
            return Response(
                {"message": "No universities found for the specified college."},
                status=status.HTTP_404_NOT_FOUND,
            )

        universities = [uni.university for uni in college_universities]
        courses = Course.objects.filter(university__in=universities)
        serializer = CourseSerializer(
            courses, many=True, context={"user": request.user}
        )

        return Response(
            {
                "message": "Courses as per colleges retrived successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CompareCoursesView(APIView):

    """
    This API is to compare the details of two courses including the fees.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API to compare two courses",
        description="""
        This API retrieves the data of two courses that are to be compared
        """,
        summary="EP-CourseCompare-01",
        request=CourseSerializer,
        parameters=[
            OpenApiParameter(
                name="initial_course",
                description="Id of the initial course.",
                required=False,
                type=OpenApiTypes.INT,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="compared_course",
                description="Id of the course to be compared with.",
                required=False,
                type=OpenApiTypes.INT,
                location=OpenApiParameter.QUERY,
            ),
        ],
        responses={200: CompareCourseDetailsSerializer},
    )
    def get(self, request, *args, **kwargs):
        initial_course_id = request.query_params.get("initial_course")
        compared_course_id = request.query_params.get("compared_course")

        if not initial_course_id or not compared_course_id:
            return Response(
                {
                    "message": "Please provide both initial_course and compared_course identifiers."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        course_ids = [initial_course_id, compared_course_id]
        course = Course.objects.filter(id__in=course_ids)

        if course.count() != 2:
            return Response(
                {"message": "One or both course not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = CompareCourseDetailsSerializer(course, many=True)

        return Response(
            {
                "message": "Data for comparison retrieved sucessfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class SemesterWiseSyllabusView(APIView):
    permission_classes = []
    """
    View to retrieve syllabus details based on syllabus ID and level number.
    """

    @extend_schema(
        operation_id="API To GET syllabus as per semester",
        description="This API retrieves the syllabus as per the specified semester.",
        responses=SyllabusDetailSerializer,
        summary="EP-Semester-wise-Syllabus-01",
    )
    def get(self, request, syllabus_id, level_no):
        syllabus_details = SyllabusDetail.objects.filter(
            syllabus_id=syllabus_id, level_no=level_no
        )
        if not syllabus_details.exists():
            return Response(
                {
                    "message": "No syllabus data found for the given syllabus and level.",
                    "data": [],
                },
                status=status.HTTP_204_NO_CONTENT,
            )
        serializer = SyllabusDetailSerializer(syllabus_details, many=True)
        return Response(
            {
                "message": "Syllabus data retrieved successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class StudentHomePageCoursesView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET four courses for student home page.",
        description="This API retrieves four courses for student home page.",
        responses=CourseSerializer,
        summary="EP-StudentHomePageCourses-01",
    )
    def get(self, request, *args, **kwargs):
        courses = Course.objects.all().order_by("id")[:5]
        serializer = CourseSerializer(courses, many=True)
        return Response(
            {"message": "Courses retrieved successfully.", "data": serializer.data}
        )

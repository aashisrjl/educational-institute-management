from django.db.models import F, Q
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import filters, status
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.common.api.v1.serializers import (
    ArticleSerializer,
    HeaderSerializer,
    MessageSerializer,
    SiteTitleContentSerializer,
)
from edu_platform.common.models import (
    Article,
    BaseBookmark,
    ContentHeader,
    Message,
    SiteTitleContent,
)
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.gallery.api.v1.serializers import GallerySerializer
from edu_platform.gallery.models import Gallery
from edu_platform.rating.models import UserRating
from edu_platform.school.api.v1.filters import (
    AdmissionFilter,
    ProgramFilter,
    SchoolFilter,
)
from edu_platform.school.api.v1.serializers import (
    AdmissionSerializer,
    ProgramSerializer,
    SchoolAllDetailSerializer,
    SchoolLevelSerializer,
    SchoolLocationSerializer,
    SchoolSerializer,
)
from edu_platform.school.models import Admission, Program, School, SchoolLevel
from edu_platform.users.mixins import CheckModulePermissionMixin
from edu_platform.users.model_choices import WorkSpaceChoices


class ProgramDetailView(CheckModulePermissionMixin, APIView):

    """
    API view to retrieve, update, or delete a Program entry based on its ID.
    """

    permission_classes = []

    def get_queryset(self):
        return Program.objects.all()

    def get_object(self, pk):
        return get_or_not_found(self.get_queryset(), id=pk)

    @extend_schema(
        operation_id="API to GET a Program by ID",
        description="This API retrieves a Program entry based on the provided ID.",
        responses={200: ProgramSerializer},
    )
    def get(self, request, pk, format=None):
        required_permissions = ["read"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        program = self.get_object(pk)
        serializer = ProgramSerializer(program)
        return Response(
            {
                "message": "Program details successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to UPDATE (PATCH) a Program by ID",
        description="This API updates a Program entry based on the provided ID using PATCH.",
        request=ProgramSerializer,
        responses={200: ProgramSerializer},
    )
    def patch(self, request, pk, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        program = self.get_object(pk)
        serializer = ProgramSerializer(program, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Program updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        operation_id="API to DELETE a Program by ID",
        description="This API deletes a Program entry based on the provided ID.",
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

        program = self.get_object(pk)
        program.delete()
        return Response(
            {"message": "Program deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class ProgramListView(CheckModulePermissionMixin, APIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = ProgramFilter
    search_fields = [
        "name",
    ]
    """
    API view to create a new Program entry or get a list of Program entries.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API to LIST all Program entries",
        description="This API retrieves a list of all Program entries.",
        responses={200: ProgramSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter program",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the program",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        programs = Program.objects.all()
        filtered_data = ProgramFilter(request.GET, queryset=programs)

        search_term = request.GET.get("search", None)
        if search_term:
            filtered_data = filtered_data.qs.filter(Q(name__icontains=search_term))
            serializer = ProgramSerializer(filtered_data, many=True)
        else:
            serializer = ProgramSerializer(filtered_data.qs, many=True)
        return Response(
            {
                "message": "Program list successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to CREATE a new Program",
        description="This API creates a new Program entry.",
        request=ProgramSerializer,
        responses={201: ProgramSerializer},
    )
    def post(self, request, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ProgramSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Program created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdmissionDetailView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    """
    API view to retrieve, update, or delete an Admission entry based on its ID.
    """

    def get_queryset(self):
        return Admission.objects.all()

    def get_object(self, pk):
        return get_or_not_found(self.get_queryset(), id=pk)

    @extend_schema(
        operation_id="API to GET an Admission by ID",
        description="This API retrieves an Admission entry based on the provided ID.",
        responses={200: AdmissionSerializer},
    )
    def get(self, request, pk, format=None):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        admission = self.get_object(pk)
        serializer = AdmissionSerializer(admission)
        return Response(
            {
                "message": "Admission details successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to UPDATE (PATCH) an Admission by ID",
        description="This API updates an Admission entry based on the provided ID using PATCH.",
        request=AdmissionSerializer,
        responses={200: AdmissionSerializer},
    )
    def patch(self, request, pk, format=None):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        admission = self.get_object(pk)
        serializer = AdmissionSerializer(admission, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Admission updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        operation_id="API to DELETE an Admission by ID",
        description="This API deletes an Admission entry based on the provided ID.",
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

        admission = self.get_object(pk)
        admission.delete()
        return Response(
            {"message": "Admission deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class AdmissionListView(CheckModulePermissionMixin, APIView):

    """
    API view to create a new Admission entry or get a list of Admission entries.
    """

    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = AdmissionFilter
    search_fields = [
        "class_name",
    ]

    permission_classes = []

    @extend_schema(
        operation_id="API to LIST all Admission entries",
        description="This API retrieves a list of all Admission entries.",
        responses={200: AdmissionSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the admission entries",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Class name",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        admissions = Admission.objects.all()
        filtered_data = AdmissionFilter(request.GET, queryset=admissions)

        search_term = request.GET.get("search", None)
        if search_term:
            filtered_data = filtered_data.qs.filter(
                Q(class_name__icontains=search_term)
            )
            serializer = AdmissionSerializer(filtered_data, many=True)
        else:
            serializer = AdmissionSerializer(filtered_data.qs, many=True)
        return Response(
            {
                "message": "Admission list successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to CREATE a new Admission",
        description="This API creates a new Admission entry.",
        request=AdmissionSerializer,
        responses={201: AdmissionSerializer},
    )
    def post(self, request, format=None):
        required_permissions = ["update"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = AdmissionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Admission created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SchoolAllDetailsView(APIView):
    permission_classes = []
    """
    School profile which includes all the details regarding school
    """

    @extend_schema(
        operation_id="API for school details",
        description="""
            This API is for getting all the details of school regarding
            rating, school details, FAQ, gallery, question answer
        """,
        summary="EP-School-All-Details-01",
    )
    def get(self, request, *args, **kwargs):
        school_slug = kwargs.get("slug")
        school_id = School.objects.get(slug=school_slug).id

        # Content Header
        school_header = ContentHeader.objects.filter(header_category="school")
        serializer = HeaderSerializer(school_header, many=True)

        overall_average = UserRating.overall_average("school", school_id)

        try:
            school_data = (
                School.objects.select_related("school_detail")
                .annotate(
                    estd_date=F("school_detail__estd_date"),
                    contact_no=F("school_detail__contact_no"),
                    website_url=F("school_detail__website_url"),
                    view_count=F("school_detail__view_count"),
                    brochure=F("school_detail__brochure"),
                )
                .get(id=school_id)
            )
        except Exception:
            raise ValidationError({"detail": "School with this id not found!"})

        bookmark_id = None
        if request.user.is_authenticated:
            bookmark = BaseBookmark.objects.filter(
                user=request.user, entity_type="school", entity_id=school_id
            ).first()
            if bookmark:
                bookmark_id = bookmark.id

        is_claimed = False
        if school_data.user:
            is_claimed = True

        school_serializer = SchoolAllDetailSerializer(
            school_data,
            context={
                "overall_average": overall_average,
                "bookmark_id": bookmark_id,
                "is_claimed": is_claimed,
            },
        )

        # News and articles
        news_articles = Article.objects.filter(
            entity_id=school_id, entity_type="school"
        )
        article_serializer = ArticleSerializer(news_articles, many=True)

        # Gallery section
        gallery = Gallery.objects.filter(entity_id=school_id, entity_type="school")
        gallery_serializer = GallerySerializer(gallery, many=True)

        # Programs
        programs = Program.objects.filter(school=school_id)
        program_serializer = ProgramSerializer(programs, many=True)

        # Admissions
        admissions = Admission.objects.filter(school=school_id)
        admission_serializer = AdmissionSerializer(admissions, many=True)

        # Getting message as per school and only one
        message = Message.objects.filter(
            entity_type="school", entity_id=school_id
        ).first()
        message_serializer = MessageSerializer(message)

        # Site title and content can be one only so getting first only
        site_title = SiteTitleContent.objects.filter(
            entity_type="school", entity_id=school_id
        ).first()
        site_title_serializer = SiteTitleContentSerializer(site_title)

        gallery_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="school") & Q(entity_id=school_id) & Q(header_type="gallery")
        ).first()
        gallery_site_serializer = SiteTitleContentSerializer(gallery_site_title)

        scholarship_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="school")
            & Q(entity_id=school_id)
            & Q(header_type="scholarship")
        ).first()
        scholarship_site_serializer = SiteTitleContentSerializer(scholarship_site_title)

        program_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="school") & Q(entity_id=school_id) & Q(header_type="program")
        ).first()
        program_site_serializer = SiteTitleContentSerializer(program_site_title)

        location_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="school") & Q(entity_id=school_id) & Q(header_type="location")
        ).first()
        location_site_serializer = SiteTitleContentSerializer(location_site_title)

        admission_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="school")
            & Q(entity_id=school_id)
            & Q(header_type="admission")
        ).first()
        admission_site_serializer = SiteTitleContentSerializer(admission_site_title)

        article_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="school") & Q(entity_id=school_id) & Q(header_type="article")
        ).first()
        article_site_serializer = SiteTitleContentSerializer(article_site_title)

        # Location
        location = (
            School.objects.select_related("school_detail")
            .annotate(
                latitude=F("school_detail__latitude"),
                longitude=F("school_detail__longitude"),
            )
            .values("latitude", "longitude")
            .get(id=school_id)
        )

        return Response(
            {
                "message": "School all details fetched successfully!",
                "data": {
                    "school_header": serializer.data,
                    "school_data": school_serializer.data,
                    "about_us": {
                        "message": message_serializer.data,
                        "site_header_content": site_title_serializer.data,
                        "code": "info",
                    },
                    "program": {
                        "program_details": program_serializer.data,
                        "site_header_content": program_site_serializer.data,
                        "code": "program",
                    },
                    "admission": {
                        "admission_details": admission_serializer.data,
                        "site_header_content": admission_site_serializer.data,
                        "code": "admission",
                    },
                    "article_data": {
                        "article_details": article_serializer.data,
                        "site_header_content": article_site_serializer.data,
                        "code": "article",
                    },
                    "location": {
                        "location_details": location,
                        "site_header_content": location_site_serializer.data,
                        "code": "location",
                    },
                    "gallery_data": {
                        "gallery_details": gallery_serializer.data,
                        "site_header_content": gallery_site_serializer.data,
                        "code": "gallery",
                    },
                    "scholarship_data": {
                        "site_header_content": scholarship_site_serializer.data,
                        "code": "scholarship",
                    },
                },
            },
            status=status.HTTP_200_OK,
        )


class SchoolListCreateView(CheckModulePermissionMixin, APIView):

    """
    This API is to retrive the list of schools and create a new one.
    """

    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = SchoolFilter
    pagination_class = CustomPageNumberPagination
    search_fields = ["name", "address"]

    permission_classes = []

    @extend_schema(
        operation_id="API to list all Schools",
        description="This API retrieves a list of all schools",
        responses={200: SchoolSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the schools",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the school",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="address",
                description="Address of the school",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="district",
                description="district of the school",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="province",
                description="province of the school",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="school_type",
                description="Type can either be cms or master_data",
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
    def get(self, request, format=None):
        required_permissions = ["read"]
        api_type = request.GET.get("school_type")
        if api_type == "cms":
            # module_code = "school_cms"
            module_code = "cms"
        elif api_type == "master_data":
            # module_code = "school_master_data"
            module_code = "master_data"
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
        schools = School.objects.all()
        filtered_data = SchoolFilter(request.GET, queryset=schools)
        queryset = filtered_data.qs

        search_term = request.GET.get("search", None)
        if search_term:
            queryset = queryset.filter(
                Q(name__icontains=search_term) | Q(address__icontains=search_term)
            )

        page = paginator.paginate_queryset(queryset, request)
        if page is not None:
            serializer = SchoolSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)

            return Response(
                {
                    "message": "Schools successfully retrieved.",
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )
        serializer = SchoolSerializer(queryset, many=True)
        return Response(
            {
                "message": "Schools successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to create a new school",
        description="This API creates a new school.",
        request=SchoolSerializer,
        responses={201: SchoolSerializer},
    )
    def post(self, request, format=None):
        required_permissions = ["create"]
        # module_code = "school_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = SchoolSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "School created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SchoolDetailView(CheckModulePermissionMixin, APIView):

    """
    This API is to retrieve, update, or delete a school entry based on id.
    """

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return School.objects.all()

    def get_object(self, slug):
        return get_or_not_found(self.get_queryset(), slug=slug)

    @extend_schema(
        operation_id="API to get a school as per id",
        description="This API retrieves a school based on the provided id.",
        responses={200: SchoolSerializer},
    )
    def get(self, request, slug, format=None):
        if request.user.role.workspace != WorkSpaceChoices.SCHOOL:
            required_permissions = ["read"]
            # module_code = "school_master_data"
            module_code = "master_data"

            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        school = self.get_object(slug)
        serializer = SchoolSerializer(school)
        return Response(
            {
                "message": "School details successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to update a school.",
        description="This API updates a school based on the provided id.",
        request=SchoolSerializer,
        responses={200: SchoolSerializer},
    )
    def patch(self, request, slug, format=None):
        if request.user.role.workspace != WorkSpaceChoices.SCHOOL:
            required_permissions = ["update"]
            # module_code = "school_master_data"
            module_code = "master_data"

            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        school = self.get_object(slug)
        serializer = SchoolSerializer(school, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "School updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        operation_id="API to delete a school as per id",
        description="This API deletes a school based on the provided id.",
        responses={204: None},
    )
    def delete(self, request, slug, format=None):
        if request.user.role.workspace != WorkSpaceChoices.SCHOOL:
            required_permissions = ["delete"]
            # module_code = "school_master_data"
            module_code = "master_data"

            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        school = self.get_object(slug)
        school.delete()
        return Response(
            {"message": "School deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class SchoolLevelListView(APIView):
    @extend_schema(
        operation_id="API to list school levels.",
        description="This API lists all the school levels.",
        summary="EP-SchoolLevel-01",
        request=SchoolLevelSerializer,
        responses={200: SchoolLevelSerializer},
    )
    def get(self, request, *args, **kwargs):
        school_level_qs = SchoolLevel.objects.all()
        serializer = SchoolLevelSerializer(school_level_qs, many=True)
        return Response(
            {
                "message": "School levels retrived successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ProgramListBySchoolView(CheckModulePermissionMixin, APIView):

    """
    API view to  get a list of Program entries as per the School.
    """

    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = ProgramFilter
    search_fields = ["name"]
    permission_classes = []

    @extend_schema(
        operation_id="API to LIST all Program entries as per School",
        description="This API retrieves a list of all Program entries as per the School Id on URL.",
        responses={200: ProgramSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter program",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the program",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, slug, format=None):
        required_permissions = ["read"]
        module_code = "cms"
        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        programs = Program.objects.filter(school__slug=slug)
        filtered_data = ProgramFilter(request.GET, queryset=programs)

        search_term = request.GET.get("search", None)
        if search_term:
            filtered_data = filtered_data.qs.filter(Q(name__icontains=search_term))
            serializer = ProgramSerializer(filtered_data, many=True)
        else:
            serializer = ProgramSerializer(filtered_data.qs, many=True)

        return Response(
            {
                "message": "Program list for the specified school successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class AdmissionListBySchoolView(CheckModulePermissionMixin, APIView):

    """
    API view to  get a list of Admission entries as per School.
    """

    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = AdmissionFilter
    search_fields = ["class_name"]
    permission_classes = []

    @extend_schema(
        operation_id="API to LIST all Admission entries as per School",
        description="This API retrieves a list of all Admission entries as per School Id on URL.",
        responses={200: AdmissionSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the admission entries",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Class name",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, slug, format=None):
        required_permissions = ["read"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        admissions = Admission.objects.filter(school__slug=slug)
        filtered_data = AdmissionFilter(request.GET, queryset=admissions)

        search_term = request.GET.get("search", None)
        if search_term:
            filtered_data = filtered_data.qs.filter(
                Q(class_name__icontains=search_term)
            )
            serializer = AdmissionSerializer(filtered_data, many=True)
        else:
            serializer = AdmissionSerializer(filtered_data.qs, many=True)
        return Response(
            {
                "message": "Admission list for the specified school successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class SchoolLocationView(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API to GET latitude and longitude of a school",
        description="API to retrive the latitude and longitude of a school from the slug provided in the url",
        summary="EP-SchoolLocation-03",
        request=SchoolLocationSerializer,
        responses={200: SchoolLocationSerializer},
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        schools = School.objects.all()
        school = get_or_not_found(schools, slug=self.kwargs.get("slug"))
        serializer = SchoolLocationSerializer(school)
        return Response(
            {"message": "Location retrieved successfully.", "data": serializer.data}
        )

    @extend_schema(
        operation_id="API to PATCH latitude and longitude of a school",
        description="API to update the latitude and longitude of a school from the slug provided in the url",
        summary="EP-SchoolLocation-04",
        request=SchoolLocationSerializer,
        responses={200: SchoolLocationSerializer},
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        schools = School.objects.all()
        school = get_or_not_found(schools, slug=self.kwargs.get("slug"))
        serializer = SchoolLocationSerializer(
            instance=school, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Location updated successfully.", "data": serializer.data}
        )

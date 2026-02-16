from django.contrib.contenttypes.models import ContentType
from django.db.models import (
    Avg,
    CharField,
    Count,
    ExpressionWrapper,
    F,
    FloatField,
    OuterRef,
    Q,
    Subquery,
    Value,
)
from django.db.models.functions import Coalesce
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import filters, status
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.college.api.v1.serializers import CollegeDetailModelSerializer
from edu_platform.college.models import College
from edu_platform.common.api.v1.filters import ArticleFilter
from edu_platform.common.api.v1.serializers import (
    AllHeaderSerializer,
    ApplyRequestSerializer,
    ApplyRequestStatusSerializer,
    ArticleSerializer,
    BaseBookmarkSerializer,
    ClaimRequestSerializer,
    ClaimRequestStatusSerializer,
    CollegeCourseFilterSerializer,
    DistrictSerializer,
    HeaderCategorySerializer,
    HeaderSerializer,
    InstitutionDistrictFilterSerializer,
    InstitutionProvinceFilterSerializer,
    MessageSerializer,
    ProvinceSerializer,
    ScholarshipAdmissionRequestCountSerializer,
    SiteTitleContentSerializer,
    UniversityCourseFilterSerializer,
)
from edu_platform.common.model_choices import (
    HEADER_CATEGORY_JSON,
    HEADER_LIST_JSON,
    ClaimRequestStatus,
    HeaderCategoryEnum,
)
from edu_platform.common.models import (
    ApplyRequest,
    Article,
    BaseBookmark,
    ClaimRequest,
    ContentHeader,
    District,
    Message,
    Province,
    SiteTitleContent,
)
from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.course.api.v1.serializers import CourseSerializer
from edu_platform.course.models import Course
from edu_platform.info.api.v1.serializers import (
    GetCollegeSerializer,
    GetSchoolSerializer,
    GetUniversitySerializer,
)
from edu_platform.rating.models import UserRating
from edu_platform.school.api.v1.serializers import SchoolDetailSerializer
from edu_platform.school.models import School
from edu_platform.student.api.v1.serializers import EducationLevelCourseCountSerializer
from edu_platform.student.models import EducationLevel
from edu_platform.university.api.v1.serializers import (
    InstituitionFilterSerializer,
    UniversityDetailSerializer,
)
from edu_platform.university.models import University
from edu_platform.users.mixins import CheckModulePermissionMixin


class ArticleDetailView(CheckModulePermissionMixin, APIView):
    """
    This API allows updating, deleting, and retrieving individual articles
    that is provided in the url.
    Articles can be retrieved by authenticated users.
    Articles can be updated, deleted by Admin.
    """

    permission_classes = []

    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = []
        else:
            self.permission_classes = [IsAuthenticated]
        return super().get_permissions()

    def get_queryset(self):
        qs = Article.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET individual article",
        description="""
        This API is to retrive the details of an article provided in the url.
        """,
        summary="EP-NewsAndArticles-03",
        request=ArticleSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = ArticleSerializer(
            self.get_object(), context={"user": request.user}
        )

        return Response(
            {
                "message": "Article detail retrieved successfuly.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To PATCH individual article",
        description="""
        This API is to update an article provided in the url.
        """,
        summary="EP-NewsAndArticles-04",
        request=ArticleSerializer,
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type
        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ArticleSerializer(
            instance=instance,
            data=request.data,
            partial=True,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {"message": "Article updated successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE individual article",
        description="""
        This API is to delete an article provided in the url.
        """,
        summary="EP-NewsAndArticles-05",
        request=ArticleSerializer,
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type

        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        instance.delete()
        return Response(
            {
                "message": "Article deleted successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ClaimRequestCreateListView(CheckModulePermissionMixin, APIView):
    """
    This API is for creating new claim request and retrieving all claim request
    present in the record.
    """

    pagination_class = CustomPageNumberPagination
    permission_classes = []

    @extend_schema(
        operation_id="API To Post Article",
        description="""
        This API is to create an Article.
        """,
        summary="EP-EC-02",
        request=ClaimRequestSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = ClaimRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Claim Request created successfully.", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )

    @extend_schema(
        operation_id="API To GET Claim Request",
        description="""
        This API is to retrive all the Claim Request from the record.
        """,
        summary="EP-EC-03",
        request=ClaimRequestSerializer,
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter claim requests",
                required=False,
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
    def get(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["read"]
        if entity_type == "college":
            module_code = "claim_request_college"
            institution_subquery = College.objects.filter(
                id=OuterRef("entity_id")
            ).values("name")[:1]
        elif entity_type == "school":
            module_code = "claim_request_school"
            institution_subquery = School.objects.filter(
                id=OuterRef("entity_id")
            ).values("name")[:1]
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        paginator = self.pagination_class()
        claim_request = ClaimRequest.objects.annotate(
            institution_name=Subquery(
                institution_subquery, output_field=CharField(null=True)
            )
        ).filter(entity_type=entity_type)
        search_term = request.GET.get("search", None)
        if search_term:
            claim_request = claim_request.filter(
                Q(full_name__icontains=search_term)
                | Q(official_email__icontains=search_term)
                | Q(mobile_no__icontains=search_term)
                | Q(institution_name__icontains=search_term)
            )
        page = paginator.paginate_queryset(claim_request, request)
        if page is not None:
            serializer = ClaimRequestSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "Claim Request retrieved successfuly.",
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )
        serializer = ClaimRequestSerializer(claim_request, many=True)
        return Response(
            {
                "message": "Claim Request retrieved successfuly.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ClaimRequestDetailView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    def get_queryset(self):
        qs = ClaimRequest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("id"))
        return object

    @extend_schema(
        operation_id="API To GET individual claim request",
        description="""
        This API is to retrive the details of an claim request provided in the url.
        """,
        summary="EP-Claim-Reuqest-01",
        request=ClaimRequestSerializer,
    )
    def get(self, request, *args, **kwargs):
        instance = self.get_object()
        entity_type = instance.entity_type
        required_permissions = ["read"]
        if entity_type == "college":
            module_code = "claim_request_college"
        elif entity_type == "school":
            module_code = "claim_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ClaimRequestSerializer(
            instance=instance, context={"request": request}
        )

        return Response(
            {
                "message": "Claim Reqest detail retrieved successfuly.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE individual article",
        description="""
        This API is to delete an article provided in the url.
        """,
        summary="EP-Claim-Request-03",
        request=ClaimRequestSerializer,
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        entity_type = instance.entity_type
        required_permissions = ["delete"]
        if entity_type == "college":
            module_code = "claim_request_college"
        elif entity_type == "school":
            module_code = "claim_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        if instance.status == ClaimRequestStatus.APPROVED:
            raise ValidationError(
                {"message": "Cannot delete approved requests.", "data": []},
            )
        instance.delete()
        return Response(
            {
                "message": "Claim Request deleted successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ClaimRequestStatusView(CheckModulePermissionMixin, APIView):
    def get_object(self):
        pk = self.kwargs.get("id")
        object = get_or_not_found(ClaimRequest.objects.all(), pk=pk)
        return object

    @extend_schema(
        operation_id="API To PATCH individual claim reqeust status",
        description="""
        This API is to update an claim reqeust provided in the url status
        """,
        summary="EP-Claim-Request-Status-03",
        request=ClaimRequestStatusSerializer,
        responses={200: ClaimRequestStatusSerializer},
    )
    def patch(self, request, *args, **kwargs):
        instance = self.get_object()
        entity_type = instance.entity_type
        required_permissions = ["update"]
        if entity_type == "college":
            module_code = "claim_request_college"
        elif entity_type == "school":
            module_code = "claim_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ClaimRequestStatusSerializer(
            instance=instance,
            data=request.data,
            context={"request": request},
            partial=True,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": f"Claim Request Status updated successfully.|\
                {request.data.get('entity_type')} user created"
                if serializer.validated_data["status"] == "approved"
                else "Claim Request Status updated successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class NewsAndArticlesByEntityTypeAndIdView(CheckModulePermissionMixin, APIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = ArticleFilter
    search_fields = ["title"]
    permission_classes = []

    @extend_schema(
        operation_id="API To GET question and answer according to the entity",
        description="""
        This API retrives the details of NewsAndArticles filtered according to the
        entity id and entity type that is provided in the url.
        The API also allows the user to filter according to the title of the
        news and article.
        """,
        summary="EP-NewsAndArticlesByEntity-01",
        request=ArticleSerializer,
        parameters=[
            OpenApiParameter(
                name="title",
                description="Title of the article to search for.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            )
        ],
    )
    def get(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        entity_id = get_entity_from_slug(entity_type, slug)

        news_and_articles = Article.objects.filter(
            entity_id=entity_id,
            entity_type=entity_type,
        )
        filtered_data = ArticleFilter(request.GET, queryset=news_and_articles)
        serializer = ArticleSerializer(filtered_data.qs, many=True)
        return Response(
            {
                "message": "NewsAndArticles retrieved successfully.",
                "data": serializer.data,
            }
        )

    @extend_schema(
        operation_id="API To Post Article",
        description="""
        This API is to create an Article according to the entity id and type provided in the url.
        """,
        summary="EP-NewsAndArticlesByEntity-02",
        request=ArticleSerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["update"]
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        entity_id = get_entity_from_slug(entity_type, slug)

        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        serializer = ArticleSerializer(
            data=request.data,
            context={
                "user": request.user,
                "entity_id": entity_id,
                "entity_type": entity_type,
            },
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Article created successfully.", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )


class AllHeaderCategoriesView(APIView):
    permission_classes = []

    def get(self, request, *args, **kwargs):
        all_header_categories = HeaderCategorySerializer(
            HEADER_CATEGORY_JSON, many=True
        )
        return Response(
            {
                "message": "All header categories retrieved successfully!",
                "data": all_header_categories.data,
            },
            status=status.HTTP_200_OK,
        )


class AllHeadersView(APIView):
    permission_classes = []

    def get(self, request, *args, **kwargs):
        all_headers = AllHeaderSerializer(HEADER_LIST_JSON, many=True)
        return Response(
            {
                "message": "All headers retrieved successfully!",
                "data": all_headers.data,
            },
            status=status.HTTP_200_OK,
        )


class HeaderListCreateView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        header_category = self.kwargs.get("entity_type")
        if header_category in HeaderCategoryEnum.ADMISSION_TEST:
            module_code = "admission_test"
        elif header_category in HeaderCategoryEnum.LMS_COURSE:
            module_code = "course_lms"
        elif (
            header_category in HeaderCategoryEnum.COLLEGE
            or header_category in HeaderCategoryEnum.SCHOOL
            or header_category in HeaderCategoryEnum.UNIVERSITY
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        headers_in_category = ContentHeader.objects.filter(
            header_category=header_category
        )
        serializer = HeaderSerializer(headers_in_category, many=True)

        # Extract header codes from headers_in_category
        category_header_codes = {header["header_code"] for header in serializer.data}

        # Prepare response data with match check
        response_data = [
            {
                "header_code": header["key"],
                "status": header["key"] in category_header_codes,
            }
            for header in HEADER_LIST_JSON
        ]

        return Response(
            {
                "message": "Headers retrieved successfully!",
                "data": response_data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for adding header",
        description="This API is for adding header in admin section",
        summary="EP-header-02",
        responses={200: HeaderSerializer},
        request=HeaderSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = HeaderSerializer(
            data=request.data, context={"header_category": kwargs.get("entity_type")}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Header created successfully!", "data": serializer.data},
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class HeaderDetailView(APIView):
    def get(self, request, *args, **kwargs):
        pass

    def update(self, request, *args, **kwargs):
        pass

    def delete(self, request, *args, **kwargs):
        pass


class HeaderSiteTitleView(APIView):
    @extend_schema(
        operation_id="API for getting header with site title",
        description="This API is for getting all the headers with site titles related to an entity",
        summary="EP-HeaderSiteTitlte-01",
    )
    def get(self, request, *args, **kwargs):
        entity_type = kwargs.get("entity_type")

        headers = ContentHeader.objects.filter(header_category=entity_type)
        serializer = HeaderSerializer(headers, many=True)
        return Response(
            {
                "message": "Header with site title retrieved successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class SiteTitleContentListCreateAPIView(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API for retrieving site title content according to the entity provided in the url",
        description="This API is for retrieving site title content according to the entity id and type from in the url",
        summary="EP-SiteTitle-03",
        responses=SiteTitleContentSerializer,
        request=SiteTitleContentSerializer,
    )
    def get(self, request, *args, **kwargs):
        # required_permissions = ["read"]

        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        if entity_type == "lmscourse":
            entity_id = get_entity_from_slug("course", slug)
        elif entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type, slug)
        header_type = self.kwargs.get("header_type")

        # if (
        #     entity_type in HeaderCategoryEnum.COLLEGE
        #     or entity_type in HeaderCategoryEnum.SCHOOL
        #     or entity_type in HeaderCategoryEnum.UNIVERSITY
        #     or entity_type in HeaderCategoryEnum.COURSE
        # ):
        #     module_code = "cms"
        # elif (
        #     entity_type in HeaderCategoryEnum.ADMISSION_TEST
        #     or entity_type in HeaderCategoryEnum.LMS_COURSE
        # ):
        #     module_code = "lms"
        # else:
        #     raise ValidationError({"message": "Invalid entity_type.", "data": []})

        # has_permission, error_response = self.has_permission(
        #     request, module_code, required_permissions
        # )
        # if not has_permission:
        #     return error_response

        site_title_contents = SiteTitleContent.objects.filter(
            entity_type=entity_type, entity_id=entity_id, header_type=header_type
        ).first()
        serializer = SiteTitleContentSerializer(site_title_contents)
        return Response(
            {
                "message": "Site title content fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for creating site title content",
        description="This API is for creating site title content",
        summary="EP-SiteTitle-02",
        responses=SiteTitleContentSerializer,
        request=SiteTitleContentSerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["update"]

        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        if entity_type == "lmscourse":
            entity_id = get_entity_from_slug("course", slug)
        elif entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type, slug)
        header_type = self.kwargs.get("header_type")

        if (
            entity_type in HeaderCategoryEnum.COLLEGE
            or entity_type in HeaderCategoryEnum.SCHOOL
            or entity_type in HeaderCategoryEnum.UNIVERSITY
            or entity_type in HeaderCategoryEnum.COURSE
        ):
            module_code = "cms"
        elif (
            entity_type in HeaderCategoryEnum.ADMISSION_TEST
            or entity_type in HeaderCategoryEnum.LMS_COURSE
        ):
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            site_title_content = get_or_not_found(
                SiteTitleContent.objects.all(),
                entity_id=entity_id,
                entity_type=entity_type,
                header_type=header_type,
            )
            serializer = SiteTitleContentSerializer(
                site_title_content,
                data=request.data,
                context={
                    "entity_id": entity_id,
                    "entity_type": entity_type,
                    "header_type": header_type,
                },
                partial=True,
            )
            message = "Content title and content updated successfully!"
            status_code = status.HTTP_200_OK
        except NotFound:
            serializer = SiteTitleContentSerializer(
                data=request.data,
                context={
                    "entity_id": entity_id,
                    "entity_type": entity_type,
                    "header_type": header_type,
                },
            )
            message = "Content title and content added successfully!"
            status_code = status.HTTP_200_OK
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": message,
                    "data": serializer.data,
                },
                status=status_code,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class MessageCreateListByEntityView(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API for retrieving messages according to the entity provided in the url",
        description="This API is for retrieving messages according to the entity id and type from in the url",
        summary="EP-Message-03",
        responses=MessageSerializer,
        request=MessageSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]

        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)

        if (
            entity_type in HeaderCategoryEnum.COLLEGE
            or entity_type in HeaderCategoryEnum.SCHOOL
            or entity_type in HeaderCategoryEnum.UNIVERSITY
        ):
            module_code = "cms"
        elif entity_type in HeaderCategoryEnum.ADMISSION_TEST:
            module_code = "admission_test"
        elif entity_type in HeaderCategoryEnum.LMS_COURSE:
            module_code = "course_lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        message_qs = Message.objects.filter(
            entity_type=entity_type, entity_id=entity_id
        ).first()
        serializer = MessageSerializer(message_qs)
        return Response(
            {
                "message": "Message fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for creating messages",
        description="This API is for creating messages",
        summary="EP-Message-02",
        responses=MessageSerializer,
        request=MessageSerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["update"]

        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)

        if (
            entity_type in HeaderCategoryEnum.COLLEGE
            or entity_type in HeaderCategoryEnum.SCHOOL
            or entity_type in HeaderCategoryEnum.UNIVERSITY
        ):
            module_code = "cms"
        elif entity_type in HeaderCategoryEnum.ADMISSION_TEST:
            module_code = "admission_test"
        elif entity_type in HeaderCategoryEnum.LMS_COURSE:
            module_code = "course_lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            messages = get_or_not_found(
                Message.objects.all(),
                entity_id=entity_id,
                entity_type=entity_type,
            )
            serializer = MessageSerializer(
                messages,
                data=request.data,
                context={
                    "user": request.user,
                    "entity_id": entity_id,
                    "entity_type": entity_type,
                },
                partial=True,
            )
            message = "Message updated successfully!"
            status_code = status.HTTP_200_OK
        except NotFound:
            serializer = MessageSerializer(
                data=request.data,
                context={
                    "user": request.user,
                    "entity_id": entity_id,
                    "entity_type": entity_type,
                },
            )
            message = "Message added successfully!"
            status_code = status.HTTP_200_OK
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": message,
                    "data": serializer.data,
                },
                status=status_code,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UpdateViewCountAPIView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API to update view count",
        description="This API updates view count as per entity type and entity id",
    )
    def patch(self, request, entity_type, slug):
        slug = self.kwargs.get("slug")
        entity_id = get_entity_from_slug(entity_type, slug)
        if entity_type == "school":
            school = School.objects.get(id=entity_id)
            if school.school_detail:
                school.school_detail.view_count += 1
                school.school_detail.save()
                serializer = SchoolDetailSerializer(school.school_detail)

        elif entity_type == "college":
            college = College.objects.get(id=entity_id)
            if college.college_detail:
                college.college_detail.view_count += 1
                college.college_detail.save()
                serializer = CollegeDetailModelSerializer(college.college_detail)

        elif entity_type == "university":
            university = University.objects.get(id=entity_id)
            if university.university_detail:
                university.university_detail.view_count += 1
                university.university_detail.save()
                serializer = UniversityDetailSerializer(university.university_detail)

        elif entity_type == "course":
            course = Course.objects.get(id=entity_id)
            if course:
                course.view_count += 1
                course.save()
                serializer = CourseSerializer(course)

        else:
            return Response(
                {"error": "Invalid entity_type"}, status=status.HTTP_400_BAD_REQUEST
            )

        return Response(
            {
                "message": "View count updated successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ApplyRequestCreateListView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="This API is for creating apply request for entities",
        description="This API allows creating apply request according to the entity id and type provided in the url.",
        request=ApplyRequestSerializer,
        responses=ApplyRequestSerializer,
        summary="EP-ApplyRequest-02",
    )
    def post(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        serializer = ApplyRequestSerializer(
            data=request.data,
            context={
                "entity_id": entity_id,
                "entity_type": entity_type,
                "user": request.user,
            },
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "ApplyRequest successfully createad.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    @extend_schema(
        operation_id="This API is for creating apply request for entities",
        description="This API allows creating apply request according to the entity id and type provided in the url.",
        request=ApplyRequestSerializer,
        responses=ApplyRequestSerializer,
        summary="EP-ApplyRequest-02",
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        if entity_type == "college":
            module_code = "apply_request_college"
        elif entity_type == "school":
            module_code = "apply_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        apply_request_qs = ApplyRequest.objects.filter(
            entity_id=entity_id,
            entity_type=entity_type,
        )
        serializer = ApplyRequestSerializer(apply_request_qs, many=True)
        return Response(
            {
                "message": "Apply requests retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ApplyRequestDetailView(CheckModulePermissionMixin, APIView):
    def get_queryset(self):
        qs = ApplyRequest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific ApplyRequest",
        description="""
        This API is to get the specific ApplyRequest based on id provided on the url.
        """,
        request=ApplyRequestSerializer,
        summary="EP-ApplyRequest-03",
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        instance = self.get_object()
        entity_type = instance.entity_type
        if entity_type == "college":
            module_code = "apply_request_college"
        elif entity_type == "school":
            module_code = "apply_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ApplyRequestSerializer(instance=instance)
        return Response(
            {
                "message": "Apply Request detail successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Remove Particular ApplyRequest",
        description="""
        This API is to delete the specific ApplyRequest based on id provided on the url.""",
        request=ApplyRequestSerializer,
        summary="EP-ApplyRequest-05",
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.delete()
        return Response(
            {
                "message": "ApplyReqeust successfully deleted from record.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE ApplyRequest Details",
        description="""
        This API is to update the details of a particular ApplyRequest based on id provided on the url.
        """,
        request=ApplyRequestSerializer,
        summary="EP-ApplyRequest-04",
    )
    def patch(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = ApplyRequestSerializer(
            instance=instance,
            data=request.data,
            partial=True,
            context={"method": request.method},
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "ApplyRequest updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ApplyRequestStatusView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    def get_queryset(self):
        qs = ApplyRequest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To update the status of a specific Apply Request",
        description="""
        This API is to update the status of an Admission/Apply request based on the id provided on the url.
        """,
        request=ApplyRequestStatusSerializer,
        summary="EP-ApplyRequestStatus-04",
    )
    def patch(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = ApplyRequestStatusSerializer(
            instance=instance, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "Apply Request status updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class BaseBookmarkListCreateView(APIView):
    permission_classes = []
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="API To GET a List of Bookmarks.",
        description="""
        This API is to retrieve the list of all bookmarks.
        """,
        responses={200: BaseBookmarkSerializer},
        parameters=[
            OpenApiParameter(
                name="entity_type",
                description="Entity Type",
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
            OpenApiParameter(
                name="search",
                description="Search query to filter bookmarks.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        entity_type = request.query_params.get("entity_type", None)
        search_query = request.query_params.get("search", None)

        filters = {"user": request.user}
        if entity_type:
            filters["entity_type"] = entity_type

        bookmarks = (
            BaseBookmark.objects.select_related("user").filter(**filters).order_by("id")
        )

        if search_query and entity_type:
            entity_model_map = {
                "college": College,
                "university": University,
                "school": School,
                "course": Course,
            }

            model = entity_model_map.get(entity_type)
            if model:
                content_type = ContentType.objects.get_for_model(model)
                entity_ids = model.objects.filter(
                    name__icontains=search_query
                ).values_list("id", flat=True)
                bookmarks = bookmarks.filter(
                    entity_id__in=entity_ids, entity_type=content_type.model
                )

        paginator = self.pagination_class()
        page = paginator.paginate_queryset(bookmarks, request, view=self)

        if page is not None:
            serializer = BaseBookmarkSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data
            response_data = {
                "message": "Bookmarks successfully retrieved.",
                "data": paginated_data,
            }
            return Response(response_data, status=status.HTTP_200_OK)

        serializer = BaseBookmarkSerializer(bookmarks, many=True)

        return Response(
            {"message": "Bookmarks successfully retrieved.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To POST Bookmark.",
        description="""
        This API is to create bookmark.
        """,
        request=BaseBookmarkSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = BaseBookmarkSerializer(
            data=request.data, context={"user": request.user}
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(user=request.user)
        return Response(
            {"message": "Bookmark created successfully.", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )


class BaseBookmarkDeleteView(APIView):
    permission_classes = []

    def get_queryset(self):
        return BaseBookmark.objects.all()

    def get_object(self):
        return get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API To DELETE a Specific BaseBookmark",
        description="""
        This API is to delete the specific BaseBookmark based on id provided on the url.
        """,
        request=BaseBookmarkSerializer,
    )
    def delete(self, request, pk):
        bookmark = self.get_object()
        bookmark.delete()
        return Response(
            {
                "message": "BaseBookmark deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_204_NO_CONTENT,
        )


class ListScholarshipAdmissionRequest(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API to GET scholarship and admission request approved/pending count",
        description="""API to retrieve the total count and pending/approved count
        of scholarship and addmission requests according to the entity_type""",
        summary="SS-ScholarshipAdmissionRequest-01",
    )
    def get(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["read"]
        if entity_type == "college":
            module_code = "application_request_college"
        elif entity_type == "school":
            module_code = "application_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        if entity_type == "college":
            qs = College.objects.all().order_by("id")
        elif entity_type == "school":
            qs = School.objects.all().order_by("id")
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})
        serializer = ScholarshipAdmissionRequestCountSerializer(
            qs, many=True, context={"entity_type": entity_type}
        )
        return Response({"message": "Retrieved successfully.", "data": serializer.data})


class ProvinceListView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET provinces.",
        description="""
        This API is to retrive every province available.
        """,
        summary="EP-Province-01",
        request=ProvinceSerializer,
        responses=ProvinceSerializer,
    )
    def get(self, request, *args, **kwargs):
        province_qs = Province.objects.all()
        serializer = ProvinceSerializer(province_qs, many=True)
        return Response(
            {"message": "Provinces retrieved successfully.", "data": serializer.data}
        )


class DistrictListView(APIView):
    @extend_schema(
        operation_id="API To GET districts.",
        description="""
        This API is to retrive every district available.
        """,
        summary="EP-Dristrict-01",
        request=DistrictSerializer,
        responses=DistrictSerializer,
    )
    def get(self, request, *args, **kwargs):
        province_qs = District.objects.all()
        serializer = DistrictSerializer(province_qs, many=True)
        return Response(
            {"message": "Districts retrieved successfully.", "data": serializer.data}
        )


class DistrictByProvinceView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET districts based on province.",
        description="""
        This API is to retrive districts based on the province id provided in the url.
        """,
        summary="EP-DistrictByProvince-01",
        request=DistrictSerializer,
        responses=DistrictSerializer,
    )
    def get(self, request, *args, **kwargs):
        province = self.kwargs.get("pk")
        district_qs = District.objects.filter(province=province)
        serializer = DistrictSerializer(district_qs, many=True)
        return Response(
            {"message": "Districts retrieved successfully.", "data": serializer.data}
        )


class ListClaimRequestAdminView(CheckModulePermissionMixin, APIView):
    """
    This API is for creating new claim request and retrieving all claim request
    present in the record.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API To GET Claim Request",
        description="""
        This API is to retrive all the Claim Request from the record.
        """,
        summary="EP-EC-03",
        request=ClaimRequestSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admin_dashboard"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        entity_type = self.kwargs.get("entity_type")
        claim_request = ClaimRequest.objects.filter(entity_type=entity_type)[:5]
        serializer = ClaimRequestSerializer(claim_request, many=True)
        return Response(
            {
                "message": "Claim Request retrieved successfuly.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class GetCourseFilterList(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET list of filters for courses",
        description="""
        This API is to retrives a list of filters the user can use to filter
        courses.
        """,
        summary="EP-CourseFilters-01",
    )
    def get(self, request, *args, **kwargs):
        university_qs = University.objects.annotate(
            count=Count("course", filter=Q(course__is_deleted=False))
        ).order_by("-count")
        unviversity_filter_serializer = InstituitionFilterSerializer(
            university_qs, many=True
        )

        edu_level_qs = EducationLevel.objects.all()
        edu_level_serializer = EducationLevelCourseCountSerializer(
            edu_level_qs, many=True
        )

        response_data = {
            "university": unviversity_filter_serializer.data,
            "edu_level": edu_level_serializer.data,
        }

        return Response(
            {
                "message": "Filters retrieved successfully.",
                "data": response_data,
            }
        )


class GetCollegeFilterList(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET list of filters for insitutions",
        description="""
        This API is to retrives a list of filters the user can use to filter
        institutions.
        """,
        summary="EP-InstitutionFilters-01",
    )
    def get(self, request, *args, **kwargs):
        courses_qs = (
            Course.objects.prefetch_related("course_college")
            .annotate(count=Count("course_college"))
            .order_by("-count")
        )
        courses_serializer = CollegeCourseFilterSerializer(courses_qs, many=True)

        university_qs = (
            University.objects.prefetch_related("university_collegeuniversity")
            .annotate(count=Count("university_collegeuniversity"))
            .order_by("-count")
        )
        university_serializer = InstituitionFilterSerializer(university_qs, many=True)

        province_qs = (
            Province.objects.prefetch_related(
                "province_district", "province_district__school_district"
            )
            .annotate(count=Count("province_district__college_district"))
            .order_by("-count")
        )
        province_serializer = InstitutionProvinceFilterSerializer(
            province_qs, many=True
        )

        district_qs = (
            District.objects.prefetch_related("college_district")
            .annotate(count=Count("college_district"))
            .order_by("-count")
        )
        district_serializer = InstitutionDistrictFilterSerializer(
            district_qs, many=True
        )

        response_data = {
            "courses": courses_serializer.data,
            "university": university_serializer.data,
            "provinces": province_serializer.data,
            "districts": district_serializer.data,
        }

        return Response(
            {"message": "Filters retrieved successfully.", "data": response_data}
        )


class GetUniversityFilterList(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET list of filters for insitutions",
        description="""
        This API is to retrives a list of filters the user can use to filter
        institutions.
        """,
        summary="EP-InstitutionFilters-01",
    )
    def get(self, request, *args, **kwargs):
        courses_qs = (
            Course.objects.values("name").annotate(count=Count("id")).order_by("-count")
        )
        courses_serializer = UniversityCourseFilterSerializer(courses_qs, many=True)

        response_data = {
            "courses": courses_serializer.data,
        }

        return Response(
            {"message": "Filters retrieved successfully.", "data": response_data}
        )


class GetSchoolFilterList(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET list of filters for schools",
        description="""
        This API is to retrives a list of filters the user can use to filter
        schools.
        """,
        summary="EP-SchoolFilters-01",
    )
    def get(self, request, *args, **kwargs):
        province_qs = (
            Province.objects.prefetch_related(
                "province_district", "province_district__school_district"
            )
            .annotate(count=Count("province_district__school_district"))
            .order_by("-count")
        )
        province_serializer = InstitutionProvinceFilterSerializer(
            province_qs, many=True
        )

        district_qs = (
            District.objects.prefetch_related("school_district")
            .annotate(count=Count("school_district"))
            .order_by("-count")
        )
        district_serializer = InstitutionDistrictFilterSerializer(
            district_qs, many=True
        )

        response_data = {
            "provinces": province_serializer.data,
            "districts": district_serializer.data,
        }

        return Response(
            {"message": "Filters retrieved successfully.", "data": response_data}
        )


class GetTopInstitutionView(APIView):
    permission_classes = []

    def get_rating_subquery(self, entity_type):
        rating_subquery = (
            UserRating.objects.filter(entity_type=entity_type, entity_id=OuterRef("id"))
            .annotate(
                average_rating=ExpressionWrapper(
                    (
                        F("academic_rating")
                        + F("social_life")
                        + F("infrastructure")
                        + F("accommodation")
                        + F("placement")
                        + F("faculty")
                    )
                    / 6.0,
                    output_field=FloatField(),
                )
            )
            .values("entity_id")
            .annotate(avg_rating=Avg("average_rating", output_field=FloatField()))
            .values("avg_rating")
        )
        return rating_subquery

    @extend_schema(
        operation_id="API To GET a Top Rated Institutions.",
        description="""
        This API retrieves five of the highest rated institutions (college, school, university)
        according to the entity_type.
        """,
    )
    def get(self, request, entity_type, *args, **kwargs):
        if entity_type == "college":
            featured_institutions = College.objects.annotate(
                rating=Coalesce(
                    Subquery(self.get_rating_subquery(entity_type)),
                    Value(0.0),
                    output_field=FloatField(),
                )
            ).order_by("-rating")[:5]

            serializer = GetCollegeSerializer(
                featured_institutions,
                many=True,
            )
        elif entity_type == "university":
            featured_institutions = University.objects.annotate(
                rating=Coalesce(
                    Subquery(self.get_rating_subquery(entity_type)),
                    Value(0.0),
                    output_field=FloatField(),
                )
            ).order_by("-rating")[:5]
            serializer = GetUniversitySerializer(featured_institutions, many=True)
        elif entity_type == "school":
            featured_institutions = School.objects.annotate(
                rating=Coalesce(
                    Subquery(self.get_rating_subquery(entity_type)),
                    Value(0.0),
                    output_field=FloatField(),
                )
            ).order_by("-rating")[:5]
            serializer = GetSchoolSerializer(featured_institutions, many=True)
        else:
            return Response(
                {"message": "Invalid institution type.", "data": []},
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(
            {
                "message": "Featured institutions retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

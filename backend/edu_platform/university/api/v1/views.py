from django.db.models import F, Q
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import filters, status
from rest_framework.response import Response
from rest_framework.serializers import ValidationError
from rest_framework.views import APIView

from edu_platform.ask_and_answer.api.v1.serializers import FAQSerializer
from edu_platform.ask_and_answer.models import FAQ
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
from edu_platform.university.api.v1.filters import UniversityFilter
from edu_platform.university.api.v1.serializers import (
    UniversityAllDetailSerializer,
    UniversitySerializer,
)
from edu_platform.university.models import University
from edu_platform.users.mixins import CheckModulePermissionMixin


class UniversityListCreateView(CheckModulePermissionMixin, APIView):
    """
    This API is to retrive the list of university and create a new one.
    """

    permissions_required = ["CAN_VIEW_DASHBOARD"]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = UniversityFilter
    search_fields = ["name", "code"]
    pagination_class = CustomPageNumberPagination
    permission_classes = []

    @extend_schema(
        operation_id="API to list all University",
        description="This API retrieves a list of all university",
        responses={200: UniversitySerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the university",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the university",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="code",
                description="Code of the university",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="course",
                description="Course offered by the university",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="university_type",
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
        # required_permissions = ["read"]
        # api_type = request.GET.get("university_type")
        # if api_type == "cms":
        #     # module_code = "university_cms"
        #     module_code = "cms"
        # elif api_type == "master_data":
        #     # module_code = "university_master_data"
        #     module_code = "master_data"
        # else:
        #     raise ValidationError({"message": "Invalid type provided.", "data": []})

        # if (
        #     request.user.is_authenticated
        #     and request.user.role.workspace != WorkSpaceChoices.STUDENT
        # ):
        #     has_permission, error_response = self.has_permission(
        #         request, module_code, required_permissions
        #     )
        #     if not has_permission:
        #         return error_response

        paginator = self.pagination_class()
        university = University.objects.all().distinct("id")
        filtered_data = UniversityFilter(request.GET, queryset=university)
        queryset = filtered_data.qs

        search_term = request.GET.get("search", None)
        if search_term:
            queryset = queryset.filter(
                Q(name__icontains=search_term)
                | Q(code__icontains=search_term)
                | Q(course__name__icontains=search_term)
            )
        page = paginator.paginate_queryset(queryset, request)
        if page is not None:
            serializer = UniversitySerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "University successfully retrieved.",
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )
        serializer = UniversitySerializer(queryset, many=True)
        return Response(
            {
                "message": "University successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to create a new university",
        description="This API creates a new university",
        request=UniversitySerializer,
        responses={201: UniversitySerializer},
    )
    def post(self, request, format=None):
        required_permissions = ["create"]
        # module_code = "university_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = UniversitySerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "University created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UniversityDetailView(CheckModulePermissionMixin, APIView):

    """
    This API is to retrieve, update, or delete a university entry based on id.
    """

    permission_classes = []

    def get_queryset(self):
        return University.objects.all()

    def get_object(self, slug):
        return get_or_not_found(self.get_queryset(), slug=slug)

    @extend_schema(
        operation_id="API to get a university as per id",
        description="This API retrieves a university based on the provided id.",
        responses={200: UniversitySerializer},
    )
    def get(self, request, slug, format=None):
        required_permissions = ["read"]
        # module_code = "university_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        university = self.get_object(slug)
        serializer = UniversitySerializer(university)
        return Response(
            {
                "message": "University details successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API to update a university.",
        description="This API updates a university based on the provided id.",
        request=UniversitySerializer,
        responses={200: UniversitySerializer},
    )
    def patch(self, request, slug, format=None):
        required_permissions = ["update"]
        # module_code = "university_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        university = self.get_object(slug)
        serializer = UniversitySerializer(
            university,
            data=request.data,
            partial=True,
            context={"method": request.method},
        )
        if serializer.is_valid():
            serializer.save(updated_by=request.user)
            return Response(
                {
                    "message": "University updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        operation_id="API to delete a university as per id",
        description="This API deletes a university based on the provided id.",
        responses={204: None},
    )
    def delete(self, request, slug, format=None):
        required_permissions = ["delete"]
        # module_code = "university_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        university = self.get_object(slug)
        university.delete()
        return Response(
            {"message": "University deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class UniversityAllDetailsView(APIView):
    permission_classes = []

    """
        University profile which includes all the details regarding university
    """

    @extend_schema(
        operation_id="API for university details",
        description="""
            This API is for getting all the details of university regarding
            rating, university details, FAQ, gallery, question answer
        """,
        summary="EP-University-All-Details-01",
    )
    def get(self, request, *args, **kwargs):
        university_slug = kwargs.get("slug")
        university_id = University.objects.get(slug=university_slug).id

        university_header = ContentHeader.objects.filter(header_category="university")
        serializer = HeaderSerializer(university_header, many=True)

        ratings = UserRating.all_category_averages("university", university_id)
        overall_average = UserRating.overall_average("university", university_id)
        ratings.update(
            {"overall_average": UserRating.overall_average("university", university_id)}
        )
        ratings.update(
            {
                "percentage_average": UserRating.rating_percentages(
                    "university", university_id
                )
            }
        )

        try:
            university_data = (
                University.objects.select_related("university_detail")
                .annotate(
                    estd_date=F("university_detail__estd_date"),
                    website_url=F("university_detail__website_url"),
                    view_count=F("university_detail__view_count"),
                )
                .get(id=university_id)
            )
        except Exception:
            raise ValidationError({"detail": "University with this id not found!"})

        bookmark_id = None
        if request.user.is_authenticated:
            bookmark = BaseBookmark.objects.filter(
                user=request.user, entity_type="university", entity_id=university_id
            ).first()
            if bookmark:
                bookmark_id = bookmark.id

        university_serializer = UniversityAllDetailSerializer(
            university_data,
            context={"overall_average": overall_average, "bookmark_id": bookmark_id},
        )

        # News and articles
        news_articles = Article.objects.filter(
            entity_id=university_id, entity_type="university"
        )[:6]
        article_serializer = ArticleSerializer(news_articles, many=True)

        # FAQ section
        faq_data = FAQ.objects.filter(
            entity_id=university_id, entity_type="university"
        )[:6]
        faq_serializer = FAQSerializer(faq_data, many=True)

        # Gallery section
        gallery = Gallery.objects.filter(
            entity_id=university_id, entity_type="university"
        )[:6]
        gallery_serializer = GallerySerializer(gallery, many=True)

        # QNA
        # question_answer = AskAndAnswer.objects.filter(
        #     entity_id=university_id, entity_type="university"
        # )[:3]
        # question_answer_serializer = AskAndAnswerSerializer(question_answer, many=True)

        # Course and fees
        # course_fees = CourseUniversityLink.objects.filter(university=university_id)[:4]
        # course_university_serializer = CourseUniversityLinkSerializer(course_fees, many=True)

        # getting message as per university and only one
        message = Message.objects.filter(
            entity_type="university", entity_id=university_id
        ).first()
        message_serializer = MessageSerializer(message)

        # site title and content can be one only so getting first only
        site_title = SiteTitleContent.objects.filter(
            entity_type="university", entity_id=university_id
        ).first()
        site_title_serializer = SiteTitleContentSerializer(site_title)

        course_fees_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="university")
            & Q(entity_id=university_id)
            & Q(header_type="course_fees")
        ).first()
        course_fees_site_serializer = SiteTitleContentSerializer(course_fees_site_title)

        article_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="university")
            & Q(entity_id=university_id)
            & Q(header_type="article")
        ).first()
        article_site_serializer = SiteTitleContentSerializer(article_site_title)

        gallery_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="university")
            & Q(entity_id=university_id)
            & Q(header_type="gallery")
        ).first()
        gallery_site_serializer = SiteTitleContentSerializer(gallery_site_title)

        faq_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="university")
            & Q(entity_id=university_id)
            & Q(header_type="FAQ")
        ).first()
        faq_site_serializer = SiteTitleContentSerializer(faq_site_title)

        qna_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="university")
            & Q(entity_id=university_id)
            & Q(header_type="QNA")
        ).first()
        qna_site_serializer = SiteTitleContentSerializer(qna_site_title)

        scholarship_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="university")
            & Q(entity_id=university_id)
            & Q(header_type="scholarship")
        ).first()
        scholarship_site_serializer = SiteTitleContentSerializer(scholarship_site_title)

        rating_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="university")
            & Q(entity_id=university_id)
            & Q(header_type="rating")
        ).first()
        rating_site_serializer = SiteTitleContentSerializer(rating_site_title)

        return Response(
            {
                "message": "University all details fetched successfully!",
                "data": {
                    "university_header": serializer.data,
                    "university_data": university_serializer.data,
                    "about_us": {
                        "message": message_serializer.data,
                        "site_header_content": site_title_serializer.data,
                        "code": "info",
                    },
                    "course_fees": {
                        "course_fees_details": [],
                        "site_header_content": course_fees_site_serializer.data,
                        "code": "course_fees",
                    },
                    "article_data": {
                        "article_details": article_serializer.data,
                        "site_header_content": article_site_serializer.data,
                        "code": "article",
                    },
                    "reviews": {
                        "rating_details": ratings,
                        "site_header_content": rating_site_serializer.data,
                        "code": "rating",
                    },
                    "scholarship": {
                        "code": "scholarship",
                        "site_header_content": scholarship_site_serializer.data,
                    },
                    "gallery_data": {
                        "gallery_details": gallery_serializer.data,
                        "site_header_content": gallery_site_serializer.data,
                        "code": "gallery",
                    },
                    "faq_data": {
                        "faq_details": faq_serializer.data,
                        "site_header_content": faq_site_serializer.data,
                        "code": "FAQ",
                    },
                    "question_answer_data": {
                        # "question_answer_data_details": question_answer_serializer.data,
                        "site_header_content": qna_site_serializer.data,
                        "code": "QNA",
                    },
                },
            },
            status=status.HTTP_200_OK,
        )

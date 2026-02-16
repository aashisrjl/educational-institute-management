from django.db.models import F, Q
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import filters, status
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.ask_and_answer.api.v1.serializers import FAQSerializer
from edu_platform.ask_and_answer.models import FAQ
from edu_platform.college.api.v1.filters import CollegeFilter, CoursesFeesFilter
from edu_platform.college.api.v1.serializers import (
    CollegeAllDetailSerializer,
    CollegeLocationSerializer,
    CollegeSerializer,
    CompareCollegesSerializer,
    CourseCollegeLinkSerializer,
    UniversityModelSerializer,
)
from edu_platform.college.models import College, CollegeUniversity, CourseCollegeLink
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
from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.course.api.v1.serializers import CourseSerializer
from edu_platform.course.models import Course
from edu_platform.gallery.api.v1.serializers import GallerySerializer
from edu_platform.gallery.models import Gallery
from edu_platform.rating.models import UserRating
from edu_platform.university.models import University
from edu_platform.users.mixins import CheckModulePermissionMixin
from edu_platform.users.model_choices import WorkSpaceChoices


class CollegeListCreateView(CheckModulePermissionMixin, APIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = CollegeFilter
    search_fields = ["name", "address", "university", "course", "min_fee", "max_fee"]
    pagination_class = CustomPageNumberPagination
    permission_classes = []

    @extend_schema(
        operation_id="API To GET a List of Colleges.",
        description="""
        This API is to retrieve the list of all Colleges.
        """,
        request=CollegeSerializer,
        responses={200: CollegeSerializer},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the colleges",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the college",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="address",
                description="Address of the college",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="university",
                description="University affiliated to the college",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="course",
                description="Courses offered by the college",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="min_fee",
                description="Minimum Fee for the range",
                required=False,
                type=OpenApiTypes.NUMBER,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="max_fee",
                description="Maximum Fee for the range",
                required=False,
                type=OpenApiTypes.NUMBER,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="district",
                description="district of the college",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="province",
                description="province of the college",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="college_type",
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
    def get(self, request, *args, **kwargs):
        # required_permissions = ["read"]
        # api_type = request.GET.get("college_type")
        # if api_type == "cms":
        #     # module_code = "college_cms"
        #     module_code = "cms"
        # elif api_type == "master_data":
        #     # module_code = "college_master_data"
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
        colleges = College.objects.all().distinct("id").order_by("id")
        filtered_data = CollegeFilter(request.GET, queryset=colleges)
        queryset = filtered_data.qs

        search_term = request.GET.get("search", None)
        if search_term:
            queryset = queryset.filter(
                Q(name__icontains=search_term)
                | Q(address__icontains=search_term)
                | Q(college_collegeuniversity__university__name__icontains=search_term)
                | Q(college_course__course__name__icontains=search_term)
            )

        page = paginator.paginate_queryset(queryset, request)
        if page is not None:
            serializer = CollegeSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "College successfully retrieved.",
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )
        serializer = CollegeSerializer(queryset, many=True)
        return Response(
            {
                "message": "College successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To POST College.",
        description="""
        This API is to create College.
        """,
        request=CollegeSerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["create"]
        # module_code = "college_master_data"
        module_code = "master_data"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = CollegeSerializer(
            data=request.data, context={"user": request.user}
        )
        serializer.is_valid(raise_exception=True)
        # serializer.save(created_by=request.user)
        # serializer.save(updated_by=request.user)
        serializer.save()
        return Response(
            {"message": "College created successfully.", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )


class CollegeDetailView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = College.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), slug=self.kwargs.get("slug"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific College",
        description="""
        This API is to get the specific College based on id provided on the url.
        """,
        request=CollegeSerializer,
        responses={200: CollegeSerializer},
    )
    def get(self, request, *args, **kwargs):
        if request.user.role.workspace != WorkSpaceChoices.COLLEGE:
            required_permissions = ["read"]
            # module_code = "college_master_data"
            module_code = "master_data"

            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        serializer = CollegeSerializer(self.get_object())
        return Response(
            {
                "message": "College detail successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE a Specific College",
        description="""
        This API is to update the details of a particular College based on id provided on the url.
        """,
        request=CollegeSerializer,
    )
    def patch(self, request, *args, **kwargs):
        if request.user.role.workspace != WorkSpaceChoices.COLLEGE:
            required_permissions = ["update"]
            # module_code = "college_master_data"
            module_code = "master_data"

            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        serializer = CollegeSerializer(
            instance=self.get_object(), data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "College detail successfully updated.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE a Specific College",
        description="""
        This API is to delete the specific College based on id provided on the url.
        """,
        request=CollegeSerializer,
    )
    def delete(self, request, *args, **kwargs):
        if request.user.role.workspace != WorkSpaceChoices.COLLEGE:
            required_permissions = ["delete"]
            # module_code = "college_master_data"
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
                "message": "College deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class CollegeAllDetailsView(APIView):
    permission_classes = []
    """
        College profile which includes all the details regarding college
    """

    @extend_schema(
        operation_id="API for college details",
        description="""
            This API is for getting all the details of college regarding
            rating,college details,FAQ, gallery, question answer
        """,
        summary="EP-College-All-Details-01",
    )
    def get(self, request, *args, **kwargs):
        college_slug = kwargs.get("slug")
        college = get_or_not_found(College.objects.all(), slug=college_slug)
        college_id = college.id

        college_header = ContentHeader.objects.filter(header_category="college")
        serializer = HeaderSerializer(college_header, many=True)

        ratings = UserRating.all_category_averages("college", college_id)
        overall_average = UserRating.overall_average("college", college_id)
        ratings.update(
            {"overall_average": UserRating.overall_average("college", college_id)}
        )
        ratings.update(
            {"percentage_average": UserRating.rating_percentages("college", college_id)}
        )

        try:
            college_data = (
                College.objects.select_related("college_detail")
                .annotate(
                    estd_date=F("college_detail__estd_date"),
                    # logo=F("college_detail__logo"),
                    contact_no=F("college_detail__contact_no"),
                    website_url=F("college_detail__website_url"),
                    # cover_image=F("college_detail__cover_image"),
                    view_count=F("college_detail__view_count"),
                    brochure=F("college_detail__brochure"),
                )
                .get(id=college_id)
            )
        except Exception:
            raise ValidationError({"detail": "College with this id not found!"})

        is_claimed = False
        if college_data.user:
            is_claimed = True

        # getting message as per college and only one
        message = Message.objects.filter(
            entity_type="college", entity_id=college_id
        ).first()
        message_serializer = MessageSerializer(message)

        # site title and content can be one only so getting first only
        site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college") & Q(entity_id=college_id) & Q(header_type="info")
        ).first()
        site_title_serializer = SiteTitleContentSerializer(site_title)

        bookmark_id = None
        if request.user.is_authenticated:
            bookmark = BaseBookmark.objects.filter(
                user=request.user, entity_type="college", entity_id=college_id
            ).first()
            if bookmark:
                bookmark_id = bookmark.id

        college_serializer = CollegeAllDetailSerializer(
            college_data,
            context={
                "overall_average": overall_average,
                "bookmark_id": bookmark_id,
                "is_claimed": is_claimed,
            },
        )

        if not is_claimed:
            college_header = ContentHeader.objects.filter(
                header_category="college", header_code="info"
            )
            serializer = HeaderSerializer(college_header, many=True)
            return Response(
                {
                    "message": "College all details fetched successfully!",
                    "data": {
                        "college_header": serializer.data,
                        "college_data": college_serializer.data,
                        "about_us": {
                            "message": message_serializer.data,
                            "site_header_content": site_title_serializer.data,
                            "code": "info",
                        },
                    },
                },
                status=status.HTTP_200_OK,
            )

        college_header = ContentHeader.objects.filter(header_category="college")
        serializer = HeaderSerializer(college_header, many=True)

        # News and articles
        news_articles = Article.objects.filter(
            entity_id=college_id, entity_type="college"
        )[:6]
        article_serializer = ArticleSerializer(news_articles, many=True)

        # FAQ section
        faq_data = FAQ.objects.filter(entity_id=college_id, entity_type="college")[:6]
        faq_serializer = FAQSerializer(faq_data, many=True)

        # Gallery section
        gallery = Gallery.objects.filter(entity_id=college_id, entity_type="college")[
            :6
        ]
        gallery_serializer = GallerySerializer(gallery, many=True)

        # QNA
        # question_answer = AskAndAnswer.objects.filter(
        #     entity_id=college_id, entity_type="college"
        # )[:3]
        # question_answer_serializer = AskAndAnswerSerializer(question_answer, many=True)

        # getting all the universities as per college
        universities = (
            University.objects.prefetch_related("university_collegeuniversity")
            .filter(university_collegeuniversity__college=college_id)
            .values("id", "name")
        )
        univsersity_serializer = UniversityModelSerializer(universities, many=True)

        # Course and fees
        course_fees = CourseCollegeLink.objects.filter(college=college_id)[:4]
        course_college_serializer = CourseCollegeLinkSerializer(course_fees, many=True)

        course_fees_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college")
            & Q(entity_id=college_id)
            & Q(header_type="course_fees")
        ).first()
        course_fees_site_serializer = SiteTitleContentSerializer(course_fees_site_title)

        gallery_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college")
            & Q(entity_id=college_id)
            & Q(header_type="gallery")
        ).first()
        gallery_site_serializer = SiteTitleContentSerializer(gallery_site_title)

        scholarship_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college")
            & Q(entity_id=college_id)
            & Q(header_type="scholarship")
        ).first()
        scholarship_site_title_serializer = SiteTitleContentSerializer(
            scholarship_site_title
        )

        faq_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college") & Q(entity_id=college_id) & Q(header_type="FAQ")
        ).first()
        faq_site_title_serializer = SiteTitleContentSerializer(faq_site_title)

        qna_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college") & Q(entity_id=college_id) & Q(header_type="QNA")
        ).first()
        qna_site_title_serializer = SiteTitleContentSerializer(qna_site_title)

        rating_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college") & Q(entity_id=college_id) & Q(header_type="rating")
        ).first()
        rating_site_title_serializer = SiteTitleContentSerializer(rating_site_title)

        article_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college")
            & Q(entity_id=college_id)
            & Q(header_type="article")
        ).first()
        article_site_title_serializer = SiteTitleContentSerializer(article_site_title)

        location_site_title = SiteTitleContent.objects.filter(
            Q(entity_type="college")
            & Q(entity_id=college_id)
            & Q(header_type="location")
        ).first()
        location_site_serializer = SiteTitleContentSerializer(location_site_title)

        location = (
            College.objects.select_related("college_detail")
            .annotate(
                latitude=F("college_detail__latitude"),
                longitude=F("college_detail__longitude"),
            )
            .values("latitude", "longitude")
            .get(id=college_id)
        )

        return Response(
            {
                "message": "College all details fetched successfully!",
                "data": {
                    "college_header": serializer.data,
                    "college_data": college_serializer.data,
                    "about_us": {
                        "message": message_serializer.data,
                        "site_header_content": site_title_serializer.data,
                        "code": "info",
                    },
                    "course_fees": {
                        "course_fees_details": course_college_serializer.data,
                        "site_header_content": course_fees_site_serializer.data,
                        "code": "course_fees",
                    },
                    "article_data": {
                        "article_details": article_serializer.data,
                        "site_header_content": article_site_title_serializer.data,
                        "code": "article",
                    },
                    "reviews": {
                        "rating_details": ratings,
                        "site_header_content": rating_site_title_serializer.data,
                        "code": "rating",
                    },
                    "scholarship": {
                        "site_header_content": scholarship_site_title_serializer.data,
                        "code": "scholarship",
                    },
                    "gallery_data": {
                        "gallery_details": gallery_serializer.data,
                        "site_header_content": gallery_site_serializer.data,
                        "code": "gallery",
                    },
                    "faq_data": {
                        "faq_details": faq_serializer.data,
                        "site_header_content": faq_site_title_serializer.data,
                        "code": "FAQ",
                    },
                    "question_answer_data": {
                        # "question_answer_data_details": question_answer_serializer.data,
                        "site_header_content": qna_site_title_serializer.data,
                        "code": "QNA",
                    },
                    "location": {
                        "location_details": location,
                        "site_header_content": location_site_serializer.data,
                        "code": "location",
                    },
                    "university_data": univsersity_serializer.data,
                },
            },
            status=status.HTTP_200_OK,
        )


class CollegeUniversityDeleteView(APIView):
    """
    This API allows deleting CollegeUniversity objects according to the
    college id and university id provided in the url.
    """

    @extend_schema(
        operation_id="API to DELETE particular CollegeUniversity objects.",
        description="""
            This API deletes an object of the CollegeUniversity model according
            to the college id and university id provided in the url.
            It is used for removing a university that is related to a college.
            Example - Allows deleting the relation of Tribhuvan university from
            Prime college.
        """,
        summary="EP-CollegeUniversityRelationDelete-05",
    )
    def delete(self, request, *args, **kwargs):
        university = University.objects.filter(id=kwargs.get("university_id")).first()
        college = College.objects.filter(id=kwargs.get("college_id")).first()
        college_university_qs = CollegeUniversity.objects.all()
        college_university = get_or_not_found(
            college_university_qs, college=college, university=university
        )
        college_university.delete()
        return Response(
            {
                "message": "Successfully deleted university from college.",
                "data": [],
            },
            status=status.HTTP_204_NO_CONTENT,
        )


class GetCourseFeesView(APIView):
    permission_classes = []

    filter_backends = [DjangoFilterBackend]
    filter_class = CoursesFeesFilter
    search_fields = ["course", "course_fee"]

    @extend_schema(
        operation_id="API for course and fees",
        description="API for getting all the fees",
        summary="EP-CollegeFees-01",
        request=CourseCollegeLinkSerializer,
        responses={200: CourseCollegeLinkSerializer},
        parameters=[
            OpenApiParameter(
                name="course",
                description="Name of the course",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="course_fee",
                description="Fees of the course",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        if entity_type == "university":
            course_university = Course.objects.filter(university_id=entity_id).order_by(
                "-id"
            )
            serializer = CourseSerializer(course_university, many=True)
        elif entity_type == "college":
            course_fees = CourseCollegeLink.objects.filter(college=entity_id).order_by(
                "-id"
            )
            serializer = CourseCollegeLinkSerializer(course_fees, many=True)
        else:
            return Response(
                {
                    "message": "No course fees found!",
                },
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(
            {
                "message": "Course fees fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CourseFeesView(APIView):
    @extend_schema(
        operation_id="API for creating course and fees",
        description="API for creating fees as per college and courses",
        summary="EP-CourseFees-02",
        request=CourseCollegeLinkSerializer,
        responses={200: CourseCollegeLinkSerializer},
    )
    def post(self, request, format=None):
        serializer = CourseCollegeLinkSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Course fee created successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )


class CompareCollegesView(APIView):

    """
    This API is to compare the details of two colleges and the courses they offer including the fees.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API to compare two colleges",
        description="""
        This API retrieves the data of two colleges that are to be compared
        """,
        summary="EP-CollegeCompare-01",
        parameters=[
            OpenApiParameter(
                name="initial_college",
                description="Id of the initial college.",
                required=False,
                type=OpenApiTypes.INT,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="compared_college",
                description="Id of the college to be compared with.",
                required=False,
                type=OpenApiTypes.INT,
                location=OpenApiParameter.QUERY,
            ),
        ],
        responses={200: CompareCollegesSerializer},
    )
    def get(self, request, *args, **kwargs):
        initial_college_id = request.query_params.get("initial_college")
        compared_college_id = request.query_params.get("compared_college")

        if not initial_college_id or not compared_college_id:
            return Response(
                {
                    "message": "Please provide both initial_college and compared_college identifiers."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        college_ids = [initial_college_id, compared_college_id]
        college = College.objects.filter(id__in=college_ids)

        if college.count() != 2:
            return Response(
                {"message": "One or both colleges not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = CompareCollegesSerializer(college, many=True)

        return Response(
            {
                "message": "Data for comparison retrieved sucessfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CourseCollegeLinkDetailView(APIView):
    def get_queryset(self):
        qs = CourseCollegeLink.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("id"))
        return object

    @extend_schema(
        operation_id="API for fetching a single course-fee of a college",
        description="API for fetching a single course-fee of a college",
        summary="EP-CourseFees-03",
        responses={200: CourseCollegeLinkSerializer},
    )
    def get(self, request, *args, **kwargs):
        serializer = CourseCollegeLinkSerializer(self.get_object())
        return Response(
            {
                "message": "College-Course-Fee detail successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for updating a single course-fee of a college",
        description="API for updating a single course-fee of a college",
        summary="EP-CourseFees-04",
        request=CourseCollegeLinkSerializer,
        responses={200: CourseCollegeLinkSerializer},
    )
    def patch(self, request, *args, **kwargs):
        serializer = CourseCollegeLinkSerializer(
            instance=self.get_object(),
            data=request.data,
            partial=True,
            context={"request": request},
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "College-Course-Fees detail successfully updated.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for deleting a single course-fee of a college",
        description="API for deleting a single course-fee of a college",
        summary="EP-CourseFees-05",
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.delete()
        return Response(
            {
                "message": "College-Course-Fees link deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class CollegeLocationView(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API to GET latitude and longitude of a college",
        description="API to retrive the latitude and longitude of a college from the slug provided in the url",
        summary="EP-CollegeLocation-03",
        request=CollegeLocationSerializer,
        responses={200: CollegeLocationSerializer},
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        colleges = College.objects.all()
        college = get_or_not_found(colleges, slug=self.kwargs.get("slug"))
        serializer = CollegeLocationSerializer(college)
        return Response(
            {"message": "Location retrieved successfully.", "data": serializer.data}
        )

    @extend_schema(
        operation_id="API to PATCH latitude and longitude of a college",
        description="API to update the latitude and longitude of a college from the slug provided in the url",
        summary="EP-CollegeLocation-04",
        request=CollegeLocationSerializer,
        responses={200: CollegeLocationSerializer},
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        colleges = College.objects.all()
        college = get_or_not_found(colleges, slug=self.kwargs.get("slug"))
        serializer = CollegeLocationSerializer(
            instance=college, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Location updated successfully.", "data": serializer.data}
        )

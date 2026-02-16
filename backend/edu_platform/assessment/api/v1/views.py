from django.db.models import Count, Q
from django.http import Http404
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import filters, status
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.viewsets import ModelViewSet

from edu_platform.assessment.api.v1.serializers import (
    BookmarkQuestionSerializer,
    CreateQuestionSerializer,
    DocumentedQuestionSerializer,
    QuestionDetailSerializer,
    QuestionDetailWithoutAnswerSerializer,
    QuestionSerializer,
    QuestionSetQuestionSerializer,
    QuestionSetSerializer,
    SectionSerializer,
)
from edu_platform.assessment.models import (
    AnswerOptionsImages,
    BookmarkQuestion,
    Question,
    QuestionImages,
    QuestionSet,
    SolutionImages,
)
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.entrance.models import Section
from edu_platform.users.mixins import CheckModulePermissionMixin


class FilteredQuestionListView(CheckModulePermissionMixin, APIView):
    """
    API view to list all questions from a specified section and question set.
    """

    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API To get Questions as per section and question set",
        description="Retrieve a list of questions related to section and question set.",
        summary="EP-US-01",
        responses={200: QuestionDetailWithoutAnswerSerializer(many=True)},
    )
    def get(self, request, question_set_id, section_id):
        questions = (
            Question.objects.filter(
                parent__isnull=True,  # This filters to only parent questions
                question_question_set_question__question_set_id=question_set_id,
                section_id=section_id,
            )
            .prefetch_related("parent_question")  # Correctly prefetch child questions
            .distinct()
        )
        serializer = QuestionDetailWithoutAnswerSerializer(
            questions, many=True, context={"user": request.user}
        )
        return Response(
            {
                "message": "Question fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class FilterQuestionFromOldQuestionView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]
    """
    API for filtering question as per question_text
    """

    @extend_schema(
        operation_id="API for filtering question as per question_text",
        description="This API is for filtering question as per question_text",
        summary="SS-AS-01",
        parameters=[
            OpenApiParameter(
                name="search_text",
                description="Part of the question text to filter by",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            )
        ],
        responses={200: QuestionSerializer},
    )
    def get(self, request, section_id, question_set_id):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        if QuestionSet.objects.filter(id=question_set_id).exists():
            search_text = request.query_params.get("search_text", "")
            questions = None
            questions = Question.objects.filter(
                parent__isnull=True,
                question_text__icontains=search_text,
                section_id=section_id,
            ).exclude(question_question_set_question__question_set_id=question_set_id)
            serializer = QuestionSerializer(questions, many=True)
            return Response(
                {
                    "message": "Question as per search text fetched successfully!",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        else:
            return Response(
                {
                    "message": "Question set does not exists!",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )


class QuestionListView(ListAPIView):
    """
    View to list all questions with their answer options and a solution.
    """

    queryset = Question.objects.all()
    serializer_class = QuestionSerializer

    @extend_schema(
        operation_id="API To get Questions",
        description="Retrieve a list of all questions.",
        summary="EP-US-01",
        responses={200: QuestionSerializer(many=True)},
    )
    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        serializer = self.get_serializer(queryset, many=True)
        return Response(
            {
                "message": "Questions retrieved successfully",
                "data": serializer.data,
            }
        )


class QuestionView(CheckModulePermissionMixin, APIView):
    """
    View to a create,list question with answer options and a solution.
    """

    @extend_schema(
        operation_id="API To POST Questions",
        description="API To Create Questions",
        summary="EP-US-01",
        request=CreateQuestionSerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["create"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = CreateQuestionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Question created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class QuestionDetailView(CheckModulePermissionMixin, APIView):
    """
    API view to handle requests to retrieve, update, and delete questions based on their ID.
    """

    @extend_schema(
        operation_id="API To Get Question",
        description="API to retrieve a single question by ID",
        summary="EP-US-01",
        responses={200: QuestionDetailSerializer},
    )
    def get(self, request, pk=None, *args, **kwargs):
        """
        Retrieve a question by its ID and return it serialized.
        If no ID is provided or the question does not exist, return an appropriate error.
        """
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        if pk is not None:
            try:
                question = Question.objects.get(pk=pk)
                serializer = QuestionDetailSerializer(
                    question, context={"user": request.user}
                )
                return Response(serializer.data)
            except Question.DoesNotExist:
                return Response(
                    {"message": "Question not found"}, status=status.HTTP_404_NOT_FOUND
                )
        else:
            return Response(
                {"message": "No question ID provided"},
                status=status.HTTP_400_BAD_REQUEST,
            )

    @extend_schema(
        operation_id="API To partial update Questions",
        description="API To partial update Questions",
        summary="EP-US-01",
        request=CreateQuestionSerializer,
    )
    def patch(self, request, pk, *args, **kwargs):
        """
        Partially update a question with the given ID using the provided data.
        If the question does not exist, return an error. If the data is invalid, return validation errors.
        """
        required_permissions = ["update"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            question = Question.objects.get(pk=pk)
        except Question.DoesNotExist:
            return Response(
                {"message": "Question not found"}, status=status.HTTP_404_NOT_FOUND
            )

        serializer = CreateQuestionSerializer(question, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @extend_schema(
        operation_id="API To delete Questions",
        description="API To delete Questions",
        summary="EP-US-01",
        request=CreateQuestionSerializer,
    )
    def delete(self, request, pk, *args, **kwargs):
        """
        Delete a question with the given ID. If the question does not exist, return an error.
        """
        required_permissions = ["delete"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            question = Question.objects.get(pk=pk)
        except Question.DoesNotExist:
            return Response(
                {"message": "Question not found"}, status=status.HTTP_404_NOT_FOUND
            )

        question.delete()
        return Response(
            {"message": "Question deleted successfully"},
            status=status.HTTP_204_NO_CONTENT,
        )


class OldQuestionCreateView(CheckModulePermissionMixin, APIView):
    """
    API view for creating old questions in a question set.
    This view handles the POST requests to add old questions to the question set. It uses a serializer
    to validate and serialize the request data. Successful creation of a question returns the serialized
    question data along with a success message. Errors in data validation result in a bad request response.
    """

    @extend_schema(
        operation_id="Create old question",
        description="""This API endpoint allows for the creation of an old question in a question set.
        It validates the input data against the QuestionSetQuestionSerializer and returns the created question
        data with a success message if valid, or errors if the input data fails validation.""",
        summary="SS-AS-02",
        request=QuestionSetQuestionSerializer,
        responses={201: QuestionSetQuestionSerializer, 400: "HTTP 400 Bad Request"},
    )
    def post(self, request, *args, **kwargs):
        """Handle POST request to add an old question to a question set."""
        required_permissions = ["create"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = QuestionSetQuestionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Old question added successfully to the question set",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class OldQuestionListView(CheckModulePermissionMixin, APIView):
    """
    API view for retrieving a list of old questions filtered by section.

    This view handles GET requests and retrieves questions based on the provided section ID.
    It returns a list of serialized questions that belong to a specific section.
    If successful, it returns the serialized data along with a success message.
    This class uses a custom serializer to ensure the data is appropriately formatted for the response.

    Attributes:
        operation_id (str): A unique identifier for the operation.
        description (str): A brief description of what the API endpoint does.
        summary (str): A short summary code or identifier for the endpoint.
        responses: Defines the structure of the response with corresponding HTTP status codes,
        using a serializer that supports multiple objects.
    """

    @extend_schema(
        operation_id="API To get Questions as per section",
        description="Retrieve a list of questions related to section.",
        summary="EP-US-02",
        responses={200: QuestionSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="has_child",
                description="Filter question on it's basis of has_child or not",
                required=False,
                type=OpenApiTypes.BOOL,
                location=OpenApiParameter.QUERY,
            )
        ],
    )
    def get(self, request, section_id, question_set_id):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        if QuestionSet.objects.filter(id=question_set_id).exists():
            """Handle GET request to retrieve old questions filtered by section ID."""
            if request.query_params.get("has_child") == "false":
                old_questions = Question.objects.filter(
                    section_id=section_id, has_child=False
                ).exclude(
                    question_question_set_question__question_set_id=question_set_id
                )
            else:
                old_questions = Question.objects.filter(
                    section_id=section_id, has_child=True
                ).exclude(
                    question_question_set_question__question_set_id=question_set_id
                )
            serializer = DocumentedQuestionSerializer(old_questions, many=True)
            return Response(
                {
                    "message": "Section wise question excluding own question retrieved successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        else:
            return Response(
                {
                    "message": "Question Set Id does not exists",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )


class QuestionSetViewSet(CheckModulePermissionMixin, ModelViewSet):
    queryset = QuestionSet.objects.all()
    serializer_class = QuestionSetSerializer

    @extend_schema(
        operation_id="List Questions",
        description="Retrieve a list of all question sets",
        summary="EP-US-02",
        responses={200: QuestionSetSerializer(many=True)},
    )
    def list(self, request, *args, **kwargs):
        response = super().list(request, *args, **kwargs)
        return Response(
            {"message": "Question sets retrieved successfully.", "data": response.data}
        )

    @extend_schema(
        operation_id="Create Question",
        description="Create a new question set",
        summary="EP-US-01",
        request=QuestionSetSerializer,
        responses={201: QuestionSetSerializer},
    )
    def create(self, request, *args, **kwargs):
        required_permissions = ["create"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        response = super().create(request, *args, **kwargs)
        return Response(
            {
                "message": "Question set created successfully.",
                "data": response.data,
            },
            status=response.status_code,
        )

    @extend_schema(
        operation_id="Retrieve Question",
        description="Retrieve a specific question set by ID",
        summary="EP-US-03",
        responses={200: QuestionSetSerializer},
    )
    def retrieve(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        try:
            response = super().retrieve(request, *args, **kwargs)
            return Response(
                {
                    "message": "Question set retrieved successfully.",
                    "data": response.data,
                },
                status=response.status_code,
            )
        except Http404:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="Update Question",
        description="Update a question set",
        summary="EP-US-04",
        request=QuestionSetSerializer,
        responses={200: QuestionSetSerializer},
    )
    def update(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        try:
            response = super().update(request, *args, **kwargs)
            return Response(
                {
                    "message": "Question set updated successfully.",
                    "data": response.data,
                },
                status=response.status_code,
            )
        except Http404:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="Partial Update Question",
        description="Partially update a question set",
        summary="EP-US-05",
        request=QuestionSetSerializer,
        responses={200: QuestionSetSerializer},
    )
    def partial_update(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        try:
            response = super().partial_update(request, *args, **kwargs)
            return Response(
                {
                    "message": "Question set partially updated successfully.",
                    "data": response.data,
                },
                status=response.status_code,
            )
        except Http404:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="Delete Question",
        description="Delete a question set",
        summary="EP-US-06",
        responses={204: None},
    )
    def destroy(self, request, *args, **kwargs):
        required_permissions = ["delete"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        try:
            response = super().destroy(request, *args, **kwargs)
            return Response(
                {"message": "Question set deleted successfully.", "data": {}},
                status=response.status_code,
            )
        except Http404:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )


class SectionViewSet(CheckModulePermissionMixin, ModelViewSet):
    queryset = Section.objects.all()
    serializer_class = SectionSerializer

    @extend_schema(
        operation_id="List Section",
        description="This API is for listing section",
        summary="EP-US-07",
        responses={200: SectionSerializer},
    )
    def list(self, request, *args, **kwargs):
        response = super().list(request, *args, **kwargs)
        return Response(
            {"message": "Section retrieved successfully.", "data": response.data}
        )

    @extend_schema(
        operation_id="Create Section",
        description="This API is for creating section",
        summary="EP-US-07",
        responses={200: SectionSerializer},
    )
    def create(self, request, *args, **kwargs):
        required_permissions = ["create"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            response = super().create(request, *args, **kwargs)
            return Response(
                {"message": "Section created successfully.", "data": response.data},
                status=status.HTTP_201_CREATED,
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="List single section",
        description="This API is for listing single section",
        summary="EP-US-07",
        responses={200: SectionSerializer},
    )
    def retrieve(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            response = super().retrieve(request, *args, **kwargs)
            return Response(
                {"message": "Section retrieved successfully.", "data": response.data}
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="Update all fields in Section",
        description="This API is for update all fields in section",
        summary="EP-US-07",
        responses={200: SectionSerializer},
    )
    def update(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        try:
            response = super().update(request, *args, **kwargs)
            return Response(
                {"message": "Section updated successfully.", "data": response.data},
                status=status.HTTP_200_OK,
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="Partial update section",
        description="This API is for partial update section",
        summary="EP-US-07",
        responses={200: SectionSerializer},
    )
    def partial_update(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        try:
            response = super().partial_update(request, *args, **kwargs)
            return Response(
                {
                    "message": "Section set partially updated successfully.",
                    "data": response.data,
                },
                status=status.HTTP_200_OK,
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="Delete Section",
        description="This API is for deleting section",
        summary="EP-US-07",
        responses={200: None},
    )
    def destroy(self, request, *args, **kwargs):
        required_permissions = ["delete"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        try:
            response = super().destroy(request, *args, **kwargs)
            return Response(
                {"message": "Section set deleted successfully.", "data": response.data},
                status=status.HTTP_204_NO_CONTENT,
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )


class TestQuestionSetListView(CheckModulePermissionMixin, ListAPIView):
    serializer_class = QuestionSetSerializer
    pagination_class = None

    @extend_schema(
        summary="List Question Sets for a Specific Admission Test",
        description="""
        Retrieves a list of all Question Sets associated with the given Admission Test ID.
        This endpoint is useful for educational platforms where tests are organized by sections or courses.
        """,
        responses={200: QuestionSetSerializer(many=True)},
        parameters=[
            {
                "name": "admission_test_id",
                "in": "path",
                "description": "The unique identifier of the Admission Test.",
                "required": True,
                "schema": {"type": "integer"},
            }
        ],
        tags=["Question Sets"],
    )
    def get(self, request, *args, **kwargs):
        """
        This method overrides the default `get` method to provide a custom
        response format that includes the admission test-specific question sets.
        """

        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        admission_test_id = kwargs.get("admission_test_id")
        self.queryset = QuestionSet.objects.filter(
            admission_test__id=admission_test_id
        ).order_by("id")
        response = super().get(request, *args, **kwargs)
        response.data = {
            "message": "Question Sets retrieved successully.",
            "data": response.data,
            "success": "True",
        }
        return response


class TestSectionListView(ListAPIView):
    serializer_class = SectionSerializer

    @extend_schema(
        summary="EP-01-10",
        description="""
            List Section for a Specific Admission Test
        """,
        responses={200: SectionSerializer(many=True)},
        parameters=[
            {
                "name": "admission_test_id",
                "in": "path",
                "description": "The unique identifier of the Admission Test.",
                "required": True,
                "schema": {"type": "integer"},
            }
        ],
    )
    def get(self, request, *args, **kwargs):
        """
        This method overrides the default `get` method to provide a custom
        response format that includes the admission test-specific question sets.
        """
        admission_test_id = kwargs.get("admission_test_id")
        question_set_id = kwargs.get("question_set_id")

        # Question model and QuestionSetQuestion is joined using prefetch_related with
        # section_question and section_question__question_question_set_question respectively.
        # The number of question is then counted and a filter is applied where has_child attribute
        # of Question model is False and the question_set_id is equal to the question_set attribute
        # of the QuestionSetQuestion model.
        section = (
            Section.objects.filter(admission_test=admission_test_id)
            .prefetch_related(
                "section_question", "section_question__question_question_set_question"
            )
            .order_by("id")
            .annotate(
                question_count=Count(
                    "section_question",
                    filter=(Q(section_question__has_child=False))
                    & Q(
                        section_question__question_question_set_question__question_set=question_set_id
                    ),
                )
            )
        )
        serializer = self.serializer_class(section, many=True)
        return Response(
            {"message": "Section fetched successfully!", "data": serializer.data},
            status=status.HTTP_200_OK,
        )


class AdmissionTestWiseSection(CheckModulePermissionMixin, ListAPIView):
    serializer_class = SectionSerializer
    permission_classes = []

    @extend_schema(
        summary="EP-01-10",
        description="""
            API for listing section as per admission test
            Used by admin only
        """,
        responses={200: SectionSerializer(many=True)},
        parameters=[
            {
                "name": "admission_test_id",
                "in": "path",
                "description": "The unique identifier of the Admission Test.",
                "required": True,
                "schema": {"type": "integer"},
            }
        ],
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        admission_test_id = kwargs.get("admission_test_id")
        section = Section.objects.filter(admission_test_id=admission_test_id).order_by(
            "id"
        )
        serializer = self.serializer_class(section, many=True)
        return Response(
            {"message": "Section fetched successfully!", "data": serializer.data},
            status=status.HTTP_200_OK,
        )


class BookmarkQuestionListCreateView(CheckModulePermissionMixin, APIView):
    serializer_class = BookmarkQuestionSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [filters.SearchFilter]
    search_fields = ["question__question_text"]
    pagination_class = CustomPageNumberPagination

    def get_queryset(self):
        queryset = BookmarkQuestion.objects.select_related("user").filter(
            user=self.request.user
        )
        search_query = self.request.query_params.get("search", None)
        if search_query:
            queryset = queryset.filter(question__question_text__icontains=search_query)
        return queryset

    @extend_schema(
        operation_id="List Bookmarks",
        description="Retrieve all bookmarks for the authenticated student.",
        responses={status.HTTP_200_OK: BookmarkQuestionSerializer(many=True)},
        parameters=[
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
    def get(self, request):
        queryset = self.get_queryset()
        paginator = self.pagination_class()
        page = paginator.paginate_queryset(queryset, request)

        if page is not None:
            serializer = self.serializer_class(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data
            response_data = {
                "message": "Bookmarks successfully retrieved.",
                "data": paginated_data,
            }
            return Response(response_data, status=status.HTTP_200_OK)

        serializer = self.serializer_class(
            instance=queryset, many=True, context={"user": request.user}
        )

        return Response(
            {
                "message": "Bookmarks retrived successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="Bookmark Question",
        description="Bookmark a question for the authenticated student.",
        request=BookmarkQuestionSerializer,
    )
    def post(self, request):
        serializer = self.serializer_class(
            data=request.data,
            context={
                "user": request.user,
            },
        )
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(
                {
                    "message": "Question bookmarked successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(
                {"message": "Bookmark already exists!", "data": serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )


class BookmarkQuestionDeleteView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="Remove a bookmark ",
        description="Remove a bookmark for the authenticated student.",
    )
    def delete(self, request, id):
        try:
            bookmark = BookmarkQuestion.objects.get(id=id)
            bookmark.delete()
            return Response(
                {"message": "Bookmark removed!", "data": {}},
                status=status.HTTP_204_NO_CONTENT,
            )
        except BookmarkQuestion.DoesNotExist:
            return Response(
                {
                    "message": "Bookmark not found.",
                    "errors": [{"non_field_errors": "Bookmark not found."}],
                },
                status=status.HTTP_404_NOT_FOUND,
            )


class QuestionSetAsPerAdmissionTestView(APIView):
    """
    API for question set as per admission test
    """

    @extend_schema(
        operation_id="API for question set as per admission test",
        description="API for question set as per admission test",
        summary="SS-AS-01",
        responses={200: QuestionSetSerializer},
    )
    def get(self, request, admission_test):
        question_set = QuestionSet.objects.filter(admission_test=admission_test)
        serializer = QuestionSetSerializer(question_set, many=True)
        return Response(
            {
                "message": "Question Set as per admission test fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class QuestionImageView(APIView):
    def delete(self, request, *args, **kwargs):
        # Get the 'id' from the URL parameters.
        image_id = kwargs.get("id")
        delete_name = kwargs.get("delete_name")
        # Get the object or automatically handle 404 error if not found.
        try:
            if delete_name == "question_image":
                image = QuestionImages.objects.get(id=image_id)
            elif delete_name == "answer_option_image":
                image = AnswerOptionsImages.objects.get(id=image_id)
            elif delete_name == "solution_image":
                image = SolutionImages.objects.get(id=image_id)
            else:
                return Response(
                    {"message": "Selected delete name is not valid!"},
                    status=status.HTTP_400_BAD_REQUEST,
                )
        except Exception:
            return Response(
                {"message": "Image not found!"}, status=status.HTTP_404_NOT_FOUND
            )
        image.delete()
        return Response(
            {"message": "Image deleted successfully!"},
            status=status.HTTP_204_NO_CONTENT,
        )

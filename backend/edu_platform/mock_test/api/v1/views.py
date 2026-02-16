# views.py
from django.db.models import Count, IntegerField, OuterRef, Prefetch, Q, Subquery
from django.http import Http404
from django.shortcuts import get_object_or_404
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import filters, status
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.assessment.api.v1.serializers import QuestionDetailSerializer
from edu_platform.assessment.models import AnswerOptions, Question
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.entrance.models import CourseTest
from edu_platform.mock_test.api.v1.filters import MockExamFilterSet, MockTestFilterSet
from edu_platform.mock_test.api.v1.serializers import MockTestSerializer
from edu_platform.mock_test.models import MockTest, MockTestSet, QuestionSet
from edu_platform.users.mixins import CheckModulePermissionMixin


class MockTestListCreateAPIView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = MockExamFilterSet
    search_fields = ["name", "admission_test"]
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="listMockTests",
        responses={
            200: MockTestSerializer(many=True),
            400: "Bad Request",
        },
        description="Retrieve a list of all mock tests.",
        summary="List Mock Tests",
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the mock-tests",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the mock test",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="admission_test",
                description="Admission Test related to the mock test",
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
    def get(self, request):
        required_permissions = ["read"]
        module_code = "mock_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        paginator = self.pagination_class()
        mock_tests = MockTest.objects.all().order_by("-id")
        filtered_data = MockExamFilterSet(request.GET, queryset=mock_tests)

        search_term = request.GET.get("search", None)
        queryset = filtered_data.qs
        if search_term:
            queryset = queryset.filter(
                Q(name__icontains=search_term)
                | Q(admission_test__name__icontains=search_term)
            )

        page = paginator.paginate_queryset(queryset, request)
        if page is not None:
            serializer = MockTestSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "Mock tests retrieved successfully.",
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )
        serializer = MockTestSerializer(queryset, many=True)
        return Response(
            {
                "message": "Mock tests retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="createMockTest",
        request=MockTestSerializer,
        responses={
            201: MockTestSerializer,
            400: "Bad Request",
        },
        description="Create a new mock test.",
        summary="Create Mock Test",
    )
    def post(self, request):
        serializer = MockTestSerializer(data=request.data)
        if serializer.is_valid():
            question_set_id = request.data.get("question_set_id")
            if question_set_id:
                try:
                    question_set = get_object_or_404(QuestionSet, id=question_set_id)
                except Http404:
                    return Response(
                        {"message": "Question set not found."},
                        status=status.HTTP_404_NOT_FOUND,
                    )
                mock_test = serializer.save()
                MockTestSet.objects.create(
                    mock_test=mock_test, question_set=question_set
                )
            else:
                mock_test = serializer.save()
            return Response(
                {
                    "message": "Mock test created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


class MockTestRetrieveUpdateDestroyAPIView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="retrieveMockTest",
        responses={
            200: MockTestSerializer,
            404: "Not Found",
        },
        description="Retrieve a single mock test by its ID.",
        summary="Retrieve Mock Test",
    )
    def get(self, request, pk):
        required_permissions = ["read"]
        module_code = "mock_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            mock_test = get_object_or_404(MockTest, pk=pk)
        except Http404:
            return Response(
                {"message": "Mock test not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = MockTestSerializer(mock_test)
        return Response(
            {
                "message": "Single mock test retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="updateMockTest",
        request=MockTestSerializer,
        responses={
            200: MockTestSerializer,
            400: "Bad Request",
            404: "Not Found",
        },
        description="Update an existing mock test by its ID.",
        summary="Update Mock Test",
    )
    def put(self, request, pk):
        required_permissions = ["update"]
        module_code = "mock_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            mock_test = get_object_or_404(MockTest, pk=pk)
        except Http404:
            return Response(
                {"message": "Mock test not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        serializer = MockTestSerializer(mock_test, data=request.data)
        if serializer.is_valid():
            question_set_id = request.data.get("question_set_id")
            if question_set_id:
                try:
                    question_set = get_object_or_404(QuestionSet, id=question_set_id)
                except Http404:
                    return Response(
                        {"message": "Question set not found."},
                        status=status.HTTP_404_NOT_FOUND,
                    )
                mock_test = serializer.save()
                MockTestSet.objects.filter(mock_test=mock_test).delete()
                MockTestSet.objects.create(
                    mock_test=mock_test, question_set=question_set
                )
            else:
                mock_test = serializer.save()
            return Response(
                {
                    "message": "Mock test updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )

    @extend_schema(
        operation_id="deleteMockTest",
        responses={
            204: None,
            404: "Not Found",
        },
        description="Delete a mock test by its ID.",
        summary="Delete Mock Test",
    )
    def delete(self, request, pk):
        required_permissions = ["delete"]
        module_code = "mock_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            mock_test = get_object_or_404(MockTest, pk=pk)
        except Http404:
            return Response(
                {"message": "Mock test not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        mock_test.delete()
        return Response(
            {
                "message": "Mock test deleted successfully.",
            },
            status=status.HTTP_204_NO_CONTENT,
        )


class MockTestListByEducationLevelView(CheckModulePermissionMixin, ListAPIView):
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend]
    filterset_class = MockTestFilterSet

    """
    API to list all the exams by admission test
    """

    @extend_schema(
        operation_id="API to list all the exams by the education level",
        description="API to list all the exams by the education level",
        summary="SS-EX-01",
        request=MockTestSerializer,
        responses={200: MockTestSerializer},
        parameters=[
            OpenApiParameter(
                name="name",
                description="Name of the mock test",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="course",
                description="Course related to the mock test",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request):
        try:
            education_level_id = request.user.student_profile.education_level.id

            course_test_prefetch = Prefetch(
                "admission_test__test_course",
                queryset=CourseTest.objects.select_related("course"),
                to_attr="_prefetched_course_tests",
            )

            question_count_subquery = (
                Question.objects.filter(
                    question_question_set_question__question_set_id=OuterRef(
                        "mock_tests_set_mock_test__question_set_id"
                    ),
                    has_child=False,
                )
                .values("question_question_set_question__question_set_id")
                .annotate(count=Count("id"))
                .values("count")
            )

            exams = self.filter_queryset(
                MockTest.objects.select_related(
                    "admission_test", "admission_test__education_level"
                )
                .prefetch_related("mock_tests_set_mock_test", course_test_prefetch)
                .filter(admission_test__education_level__id=education_level_id)
                .annotate(
                    question_count=Subquery(
                        question_count_subquery, output_field=IntegerField()
                    )
                )
                .order_by("-id")
            )
            serializer = MockTestSerializer(
                exams, many=True, context={"request": request}
            )
            return Response(
                {
                    "message": "Mock test fetched successfully!",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        except Exception:
            return Response(
                {
                    "message": "Mock test couldn't be fetched, check education level in student!",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )


class MockTestFilteredQuestionListView(APIView):
    """
    API view to list all questions from a specified section and question set.
    """

    @extend_schema(
        operation_id="API To get Questions as per section and question set",
        description="Retrieve a list of questions related to section and question set.",
        summary="EP-US-01",
        responses={200: QuestionDetailSerializer(many=True)},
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
        serializer = QuestionDetailSerializer(
            questions, many=True, context={"user": request.user}
        )
        return Response(
            {
                "message": "Question fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class CheckAnswerView(APIView):
    @extend_schema(
        operation_id="checkAnswer",
        parameters=[
            {
                "name": "question_id",
                "description": "ID of the question to check",
                "required": True,
                "type": "integer",
                "in": "path",
            },
            {
                "name": "answer_id",
                "description": "ID of the selected answer option",
                "required": True,
                "type": "integer",
                "in": "path",
            },
        ],
        responses={
            200: "Answer checked successfully.",
            400: "Bad Request",
            404: "Not Found",
        },
        description="Check if the provided answer option to a question is correct.",
        summary="Check Answer",
    )
    def get(self, request, question_id, answer_id):
        try:
            question = get_object_or_404(Question, id=question_id)
        except Http404:
            return Response(
                {"message": "Question not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        try:
            answer_option = get_object_or_404(
                AnswerOptions, id=answer_id, question=question
            )
        except Http404:
            return Response(
                {"message": "Answer option not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        selected_answer = answer_option.id
        is_correct = answer_option.is_correct

        if is_correct is True:
            correct_answer = selected_answer
        else:
            options = AnswerOptions.objects.filter(question=question)
            for option in options:
                if option.is_correct is True:
                    correct_answer = option.id

        # Fetch solution if exists
        solution = None
        if hasattr(question, "question_solution"):
            solution = (
                question.question_solution.description or "No description provided"
            )
            if question.question_solution.image:
                solution_image = request.build_absolute_uri(
                    question.question_solution.image.url
                )
            else:
                solution_image = None
        else:
            solution_image = None

        return Response(
            {
                "message": "Answer checked successfully.",
                "selected_answer": selected_answer,
                "correct_answer": correct_answer,
                "is_correct": is_correct,
                "solution_description": solution,
                "solution_image": solution_image,
                "marks": question.marks,
            },
            status=status.HTTP_200_OK,
        )


class MockTestStudentList(ListAPIView):
    permission_classes = []
    filter_backends = [DjangoFilterBackend]
    """
    API to list mock exams for unauthenticated users.
    """

    @extend_schema(
        operation_id="API to list all the mock exams for unauthenticated users",
        description="API to list all the mock exams for unauthenticated users",
        summary="SS-EX-01",
        request=MockTestSerializer,
        responses={200: MockTestSerializer},
        parameters=[
            OpenApiParameter(
                name="name",
                description="Name of the mock test",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            )
        ],
    )
    def get(self, request):
        try:
            exams = MockTest.objects.all().order_by("-id")
            serializer = MockTestSerializer(
                exams, many=True, context={"request": request}
            )
            return Response(
                {
                    "message": "Mock test fetched successfully!",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        except Exception:
            return Response(
                {
                    "message": "Mock test couldn't be fetched, check education level in student!",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

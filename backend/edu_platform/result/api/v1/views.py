from django.db.models import (
    BooleanField,
    Case,
    CharField,
    Count,
    F,
    FloatField,
    IntegerField,
    OuterRef,
    Q,
    Subquery,
    Value,
    When,
)
from django.db.models.functions import Coalesce, Concat
from django.utils import timezone
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, OpenApiResponse, extend_schema
from rest_framework import status
from rest_framework.exceptions import NotFound, ValidationError
from rest_framework.generics import ListAPIView
from rest_framework.parsers import MultiPartParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.assessment.models import Question
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.exam.models import (
    Exam,
    ExamAttempt,
    ExamQuestionAnswerAttempt,
    ExamRequest,
    ExamSet,
)
from edu_platform.result.api.v1.serializers import (
    DisplayPublishedUnpublishedResulSerializer,
    ExamQuestionAnswerAttemptSerializer,
    ExamStudentResultSerializer,
    ImportMarksSerializer,
    PreviewResultQuestionSerializer,
    ResultSerializer,
    SectionResultSerializer,
    SpecificResultSerializer,
)
from edu_platform.result.models import ExamResult, SectionResult
from edu_platform.users.mixins import CheckModulePermissionMixin


class ExamQuestionAnswerAttemptView(CheckModulePermissionMixin, APIView):
    """
    API to create or update an answer attempt for an exam and user.
    """

    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API to create or update answer attempt for exam and user",
        description="API to create or update an answer attempt for exam and user",
        summary="SS-RS-02",
        request=ExamQuestionAnswerAttemptSerializer,
        responses={
            200: OpenApiResponse(
                response=ExamQuestionAnswerAttemptSerializer,
                description="Successful response",
            ),
            400: OpenApiResponse(
                response=ExamQuestionAnswerAttemptSerializer,
                description="Bad request due to invalid data",
            ),
        },
    )
    def post(self, request, *args, **kwargs):
        exam = request.data.get("exam")
        user = request.data.get("user")
        question = request.data.get("question")

        instance = ExamQuestionAnswerAttempt.objects.filter(
            exam=exam, user=user, question=question
        ).first()

        if instance:
            serializer = ExamQuestionAnswerAttemptSerializer(
                instance, data=request.data, partial=True
            )
            action = "updated"
        else:
            serializer = ExamQuestionAnswerAttemptSerializer(data=request.data)
            action = "created"

        if serializer.is_valid():
            serializer.save()
            message = f"Answer attempt for exam and user {action} successfully!"
            return Response(
                {"message": message, "data": serializer.data}, status=status.HTTP_200_OK
            )
        else:
            return Response(
                {
                    "message": "Could not save answer attempt by user for exam",
                    "data": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )


class ExamQuestionAnswerAttemptListView(CheckModulePermissionMixin, APIView):
    """
    API for question attempt list as per user and exam
    """

    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API for question attempt list as per user and exam",
        description="API for question attempt list as per user and exam",
        summary="SS-EX-02",
        responses={200: ExamQuestionAnswerAttemptSerializer},
    )
    def get(self, request, exam_id):
        user = request.user.id
        query = ExamQuestionAnswerAttempt.objects.filter(exam=exam_id, user=user)
        serializer = ExamQuestionAnswerAttemptSerializer(query, many=True)
        return Response(
            {
                "message": "User Exam related attempts fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ExamRequestResultView(CheckModulePermissionMixin, ListAPIView):
    """
    Allows listing of exam attemts and result .
    """

    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="Exam Result for students",
        description="""
        This API is for exam result
        """,
        summary="SS-RS-01",
        parameters=[
            OpenApiParameter(
                name="name",
                description="Name of the exam",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            )
        ],
    )
    def get(self, request, *args, **kwargs):
        user = request.user
        current_datetime = timezone.localtime()

        exam_name = request.query_params.get("name")

        exam_result_subquery = (
            ExamResult.objects.filter(
                exam=OuterRef("exam_id"), user=OuterRef("user_id")
            )
            .order_by("-id")
            .values(
                "marks",
                "grade",
                "type",
                "total_questions_attempted",
                "total_right_answers",
                "total_wrong_answers",
            )[:1]
        )

        queryset = (
            ExamRequest.objects.filter(
                user=user,
                is_approved="ap",
                exam__is_active=True,
                exam__scheduled_result_time__lte=current_datetime,
            )
            .select_related("user", "exam")
            .prefetch_related(
                "exam__examresult_set", "exam__examquestionanswerattempt_set"
            )
            .order_by("-id")
            .annotate(
                exam_name=F("exam__name"),
                marks=Subquery(exam_result_subquery.values("marks")),
                grade=Subquery(exam_result_subquery.values("grade")),
                type=Subquery(exam_result_subquery.values("type")),
                total_questions_attempted=Subquery(
                    exam_result_subquery.values("total_questions_attempted")
                ),
                total_right_answers=Subquery(
                    exam_result_subquery.values("total_right_answers")
                ),
                total_wrong_answers=Subquery(
                    exam_result_subquery.values("total_wrong_answers")
                ),
                exam_date=F("exam__date"),
                exam_start_time=F("exam__start_time"),
                scheduled_result_time=F("exam__scheduled_result_time"),
                full_marks=F("exam__admission_test__full_marks"),
                pass_marks=F("exam__admission_test__pass_marks"),
                question_set_id=F("exam__examset__question_set__id"),
                total_question_count=Count(
                    "exam__examset__question_set__question_set_question_set_question__question",
                    filter=Q(
                        exam__examset__question_set__question_set_question_set_question__question__has_child=False
                    ),
                    distinct=True,
                ),
                exam_type=F("exam__type"),
            )
            .values(
                "id",
                "marks",
                "grade",
                "type",
                "exam_name",
                "exam_date",
                "exam_start_time",
                "scheduled_result_time",
                "full_marks",
                "pass_marks",
                "question_set_id",
                "total_questions_attempted",
                "total_right_answers",
                "total_wrong_answers",
                "total_question_count",
                "exam_type",
            )
        )

        results = list(queryset)

        if exam_name:
            results = list(queryset.filter(exam_name__icontains=exam_name))

        if not queryset.exists():
            return Response(
                {"message": "Results are not yet released."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(
            {
                "message": "Exam Result successfully retrieved.",
                "data": {
                    "exam_result": results,
                },
            },
            status=status.HTTP_200_OK,
        )


class DisplayPublishedUnpublishedAdmin(CheckModulePermissionMixin, APIView):
    permission_classes = []
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="Exam Display published and unpublished results",
        description="""
        Exam Display published and unpublished results
        """,
        summary="SS-RS-02",
        parameters=[
            OpenApiParameter(
                name="is_published",
                description="Part of the question text to filter by",
                required=False,
                type=OpenApiTypes.BOOL,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="search",
                description="Name of the exam",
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
        is_published = request.GET.get("is_published")
        required_permissions = ["read"]
        if is_published == "true":
            module_code = "published_result"
        elif is_published == "false":
            module_code = "unpublished_result"
        else:
            raise ValidationError({"message": "Invalid type provided.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        paginator = self.pagination_class()
        search_term = request.GET.get("search")

        exams = None

        if is_published == "true":
            message = "Published exams fetched successfully!"
            exams = (
                Exam.objects.prefetch_related("examrequest_set")
                .filter(is_active=True, scheduled_result_time__lt=timezone.localtime())
                .annotate(
                    number_of_students=Count(
                        "examrequest",
                        filter=Q(
                            examrequest__is_approved="ap",
                        ),
                    ),
                    exam_date=F("date"),
                )
                .order_by("-id")
                .values(
                    "id",
                    "name",
                    "date",
                    "number_of_students",
                    "scheduled_result_time",
                    "exam_date",
                    "type",
                )
            )
        elif is_published == "false":
            message = "Unpublished exams fetched successfully!"
            exams = (
                Exam.objects.prefetch_related("examrequest_set")
                .filter(is_active=True, scheduled_result_time__gte=timezone.localtime())
                .annotate(
                    number_of_students=Count(
                        "examrequest",
                        filter=Q(
                            examrequest__is_approved="ap",
                        ),
                    ),
                    exam_date=F("date"),
                )
                .order_by("-id")
                .values(
                    "id",
                    "name",
                    "date",
                    "number_of_students",
                    "scheduled_result_time",
                    "exam_date",
                    "type",
                )
            )
        else:
            return Response(
                {
                    "message": "Incorrect selection of published and unpublished status",
                    "data": exams,
                },
                status=status.HTTP_404_NOT_FOUND,
            )

        if search_term:
            exams = exams.filter(name__icontains=search_term)

        page = paginator.paginate_queryset(exams, request)
        if page is not None:
            serializer = DisplayPublishedUnpublishedResulSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": message,
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )

        serializer = DisplayPublishedUnpublishedResulSerializer(exams, many=True)
        return Response(
            {
                "message": message,
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class AllResultStudentByExamView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="All results of students as per exam",
        description="""
        This API is for getting all the results of students as per exam
        """,
        summary="SS-RS-02",
        parameters=[
            OpenApiParameter(
                name="is_published",
                description="get published or unpublished exams",
                required=False,
                type=OpenApiTypes.BOOL,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="search",
                description="Search term to filter claim requests",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        is_published = request.GET.get("is_published")
        required_permissions = ["read"]
        if is_published == "true":
            module_code = "published_result"
        elif is_published == "false":
            module_code = "unpublished_result"
        else:
            raise ValidationError({"message": "Invalid type provided.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_id = kwargs.get("exam_id")
        exam_qs = Exam.objects.all()
        exam = get_or_not_found(exam_qs, pk=exam_id)
        try:
            # Subquery to get the marks obtained by the student for the specific exam
            marks_subquery = ExamResult.objects.filter(
                exam_id=OuterRef("exam_id"), user_id=OuterRef("user_id")
            ).values("marks")[:1]

            # Subquery to get the result id of the student
            exam_result_id_subquery = ExamResult.objects.filter(
                exam_id=OuterRef("exam_id"), user_id=OuterRef("user_id")
            ).values("id")[:1]

            # Subquery to get the start time of the exam attempt
            start_time_subquery = ExamAttempt.objects.filter(
                exam_id=OuterRef("exam_id"), user_id=OuterRef("user_id")
            ).values("created_at")[:1]

            # Subquery to get the submission time of the exam attempt
            submission_time_subquery = ExamAttempt.objects.filter(
                exam_id=OuterRef("exam_id"), user_id=OuterRef("user_id")
            ).values("submission_time")[:1]

            exam_student_results = (
                ExamRequest.objects.filter(exam=exam, is_approved="ap")
                .prefetch_related("exam_request_exam_admit_card")
                .select_related("user__student_profile")
                .annotate(
                    student_id=F("exam_request_exam_admit_card__roll_no"),
                    student_name=Concat(
                        F("user__student_profile__first_name"),
                        Value(" "),
                        Coalesce(F("user__student_profile__middle_name"), Value("")),
                        Value(" "),
                        F("user__student_profile__last_name"),
                        output_field=CharField(),
                    ),
                    marks_obtained=Subquery(marks_subquery, output_field=FloatField()),
                    exam_date=F("exam__date"),
                    result_status=Case(
                        When(
                            marks_obtained__gte=F("exam__admission_test__pass_marks"),
                            then=Value(True),
                        ),
                        default=Value(False),
                        output_field=BooleanField(),
                    ),
                    start_time=Subquery(start_time_subquery),
                    submission_time=Subquery(submission_time_subquery),
                    result_id=Subquery(
                        exam_result_id_subquery, output_field=IntegerField()
                    ),
                )
                .order_by(
                    F("marks_obtained").desc(
                        nulls_last=True
                    ),  # Order by marks descending
                    F("student_name").asc(),
                )
            )
            search_term = request.GET.get("search", None)
            if search_term:
                exam_student_results = exam_student_results.filter(
                    Q(student_name__icontains=search_term)
                    | Q(student_id__icontains=search_term)
                )
            exam_student_results = exam_student_results.values(
                "id",
                "student_id",
                "student_name",
                "exam_date",
                "marks_obtained",
                "user_id",
                "has_attempted",
                "result_status",
                "start_time",
                "submission_time",
                "result_id",
                "exam__id",
            )
            serializer = ExamStudentResultSerializer(exam_student_results, many=True)

            count = ExamRequest.objects.filter(
                exam=exam,
                is_approved="ap",
            ).count()
            exam_set = ExamSet.objects.filter(exam=exam).first()
            sections = (
                Exam.objects.prefetch_related("admission_test__section_set")
                .filter(id=exam_id)
                .annotate(
                    section_id=F("admission_test__section__id"),
                    section=F("admission_test__section__name"),
                )
                .values("section_id", "section")
                .order_by("section_id")
            )
            return Response(
                {
                    "message": "Exam Results successfully retrieved.",
                    "data": {
                        "exam_student_results": serializer.data,
                        "count": count,
                        "question_set": exam_set.question_set.name,
                        "university": exam_set.question_set.admission_test.university.name,
                        "exam_name": exam_set.exam.name,
                        "exam_type": exam_set.exam.type,
                        "exam_date": exam_set.exam.date,
                        "exam_id": exam.id,
                        "sections": sections,
                    },
                },
                status=status.HTTP_200_OK,
            )
        except AttributeError:
            return Response(
                {"message": "ExamSet not found", "data": []}, status=status.HTTP_200_OK
            )


class AddExamResultView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="Add result from admin",
        description="This API is for adding single result for student by admin",
        summary="SS-RS-2",
        request=ResultSerializer,
        responses={200: ResultSerializer},
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["create"]
        module_code = "unpublished_result"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ResultSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Result Added successfully!", "data": serializer.data},
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UpdateExamResultView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, pk):
        try:
            return ExamResult.objects.get(pk=pk)
        except ExamResult.DoesNotExist:
            raise NotFound(detail="Object not found", code=404)

    @extend_schema(
        operation_id="API for patching the exam result",
        description="This API is for updating the exam results partially",
        summary="SS-RS-03",
        request=ResultSerializer,
        responses={200: ResultSerializer},
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "unpublished_result"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        instance = self.get_object(kwargs.get("id"))
        serializer = ResultSerializer(
            instance=instance,
            data=request.data,
            partial=True,
            context={"request": request},
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Result updated successfully!", "data": serializer.data},
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_200_OK)


class SpecificResultView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="Get specific result for students",
        description="API for getting specific results for students",
        summary="SS-RS-01",
    )
    def get(self, request, *args, **kwargs):
        exam_request_id = kwargs.get("exam_request_id")
        exam_request_qs = ExamRequest.objects.all()
        exam_request = get_or_not_found(exam_request_qs, id=exam_request_id)
        serializer = SpecificResultSerializer(exam_request)
        return Response(
            {
                "message": "Exam Results successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ResultPreview(CheckModulePermissionMixin, APIView):
    """
    This API is for getting all results preview for students
    """

    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="Result Preview for student",
        description="API for result preview for students",
        summary="RS-01-02",
    )
    def get(self, request, *args, **kwargs):
        question_set_id = kwargs.get("question_set_id")
        exam_id = kwargs.get("exam_id")
        if Exam.objects.filter(id=exam_id).exists():
            questions = Question.objects.filter(
                parent__isnull=True,
                question_question_set_question__question_set_id=question_set_id,
            ).order_by("section", "id")
            serializer = PreviewResultQuestionSerializer(
                questions,
                many=True,
                context={
                    "user": request.user,
                    "exam_id": exam_id,
                },
            )
            return Response(
                {"message": "Details fetched successfully!", "data": serializer.data},
                status=status.HTTP_200_OK,
            )
        else:
            return Response(
                {"message": "Exam not found!"}, status=status.HTTP_404_NOT_FOUND
            )


class ImportMarksView(APIView):
    parser_classes = (MultiPartParser,)

    @extend_schema(
        operation_id="Import Marks from file for physical exam",
        description="API for importing marks from an excel file for physical exams.",
        summary="SS-ImportMarks-02",
        request=ImportMarksSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = ImportMarksSerializer(
            data=request.data, context={"exam_id": kwargs.get("exam_id")}
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Exam Results successfully created.", "data": []},
            status=status.HTTP_200_OK,
        )


class DisplayPublishedStudentResults(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API to GET published exam results for unatuthenticated users",
        description="""
        API to display published results for unatuthenticated users.
        """,
        summary="SS-RS-02",
    )
    def get(self, request, *args, **kwargs):
        current_date = timezone.now().date()
        one_week_ago = current_date - timezone.timedelta(days=7)
        exams = (
            Exam.objects.filter(
                scheduled_result_time__gte=one_week_ago,
                scheduled_result_time__lt=timezone.localtime(),
            )
            .annotate(
                full_marks=F("admission_test__full_marks"),
                question_count=Count(
                    "examset__question_set__question_set_question_set_question__question",
                    filter=Q(
                        examset__question_set__question_set_question_set_question__question__has_child=False
                    ),
                    distinct=True,
                ),
            )
            .order_by("-id")
            .values("id", "name", "date", "type", "full_marks", "question_count")
        )
        return Response(
            {
                "message": "Published exams fetched successfully!",
                "data": exams,
            },
            status=status.HTTP_200_OK,
        )


class AddSectionMarksView(APIView):
    @extend_schema(
        operation_id="Add marks for specified section of an exam from admin",
        description="This API is for adding marks obtained by student in a section of an exam",
        summary="SS-RS-2",
        request=SectionResultSerializer,
        responses={200: SectionResultSerializer},
    )
    def post(self, request, *args, **kwargs):
        serializer = SectionResultSerializer(
            data=request.data, context={"request": request}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Result Added successfully!", "data": serializer.data},
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UpdateSectionResultView(APIView):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = SectionResult.objects.all()
        return qs

    def get_object(self, pk):
        object = get_or_not_found(self.get_queryset(), pk=pk)
        return object

    @extend_schema(
        operation_id="API for patching the section result",
        description="This API is for updating the section result results partially",
        summary="SS-RS-03",
        request=SectionResultSerializer,
        responses={200: SectionResultSerializer},
    )
    def patch(self, request, *args, **kwargs):
        instance = self.get_object(kwargs.get("id"))
        serializer = SectionResultSerializer(
            instance=instance,
            data=request.data,
            partial=True,
            context={"request": request},
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Section Result updated successfully!",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_200_OK)

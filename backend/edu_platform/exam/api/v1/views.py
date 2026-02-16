import logging
from datetime import datetime

from django.db.models import CharField, F, ImageField, Q, Value
from django.db.models.functions import Coalesce, Concat
from django.utils import timezone
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import filters, status
from rest_framework.exceptions import ValidationError
from rest_framework.generics import GenericAPIView, ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.viewsets import ModelViewSet

from config.settings.base import LOGGING
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.exam.api.v1.filters import (
    ExamCenterFilterSet,
    ExamFilterSet,
    LiveExamFilterSet,
)
from edu_platform.exam.api.v1.serializers import (
    ExamAttemptSerializer,
    ExamCenterSerializer,
    ExamRequestApprovalSerializer,
    ExamRequestBulkApprovalSerializer,
    ExamRequestSerializer,
    ExamRequestUpdateAttemptSerializer,
    ExamSerializer,
    ExamStudentListSerializer,
)
from edu_platform.exam.model_choices import ExamRequestStatus
from edu_platform.exam.models import (
    Exam,
    ExamAdmitCard,
    ExamAttempt,
    ExamCenter,
    ExamRequest,
    ExamSet,
)
from edu_platform.notification.utils import send_notification_to_user_or_group
from edu_platform.users.mixins import CheckModulePermissionMixin
from edu_platform.users.model_choices import WorkSpaceChoices

logging.config.dictConfig(LOGGING)
logger = logging.getLogger("application_log")


class ExamCenterListCreateView(CheckModulePermissionMixin, APIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = ExamCenterFilterSet
    search_fields = ["name", "code"]

    @extend_schema(
        operation_id="API To GET Exam Center",
        description="""
        This API is to retrieve the list of Exam Center.
        """,
        summary="EP-EC-01",
        request=ExamCenterSerializer,
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the exam center",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the exam center",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="code",
                description="Code of the exam center",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request):
        required_permissions = ["read"]
        module_code = "exam_center"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_center = ExamCenter.objects.all()
        filtered_data = ExamCenterFilterSet(request.GET, queryset=exam_center)

        search_term = request.GET.get("search", None)
        if search_term:
            filtered_data = filtered_data.qs.filter(
                Q(name__icontains=search_term) | Q(code__icontains=search_term)
            )
            serializer = ExamCenterSerializer(filtered_data, many=True)
        else:
            serializer = ExamCenterSerializer(filtered_data.qs, many=True)
        return Response(
            {
                "message": "Exam Center successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Post Exam Center",
        description="""
        This API is to add a Exam Center.
        """,
        summary="EP-EC-02",
        request=ExamCenterSerializer,
    )
    def post(self, request):
        required_permissions = ["create"]
        module_code = "exam_center"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ExamCenterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Exam Center successfully created.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            raise ValidationError(serializer.errors, status.HTTP_400_BAD_REQUEST)


class ExamCenterDetailView(CheckModulePermissionMixin, GenericAPIView):
    serializer_class = ExamCenterSerializer
    queryset = ExamCenter.objects.all()

    permission_classes = []

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        self.check_object_permissions(self.request, object)
        return object

    @extend_schema(
        operation_id="API To GET a Specific Exam Center",
        description="""
        This API is to get the specific Exam Center based on id provided on the url.
        """,
        summary="EP-EC-03",
        request=ExamCenterSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "exam_center"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.get_serializer(instance=self.get_object())
        return Response(
            {
                "message": "Exam Center successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE Exam Center Details",
        description="""
        This API is to update the details of a particular Exam Center based on id provided on the url.
        """,
        summary="EP-EC-04",
        request=ExamCenterSerializer,
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "exam_center"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.get_serializer(
            instance=self.get_object(), data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "Exam Center updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Remove Particular Exam Center ",
        description="""
        This API is to delete the specific Exam Center  based on id provided on the url.""",
        summary="EP-EC-05",
        request=ExamCenterSerializer,
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["delete"]
        module_code = "exam_center"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        instance = self.get_object()
        instance.delete()
        return Response(
            {
                "message": "Exam Center deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ExamListCreateView(CheckModulePermissionMixin, APIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = ExamFilterSet
    search_fields = ["name", "admission_test"]
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="API To GET a List of Exams.",
        description="""
        This API is to retrieve the list of all Exams.
        """,
        request=ExamSerializer,
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the exams",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the exam",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="admission_test",
                description="Admission Test related to the exam",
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
        required_permissions = ["read"]
        module_code = "live_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            if not error_response:
                return Response(
                    {"message": "You do not have the requried permission.", "data": []},
                    status=status.HTTP_403_FORBIDDEN,
                )
            return error_response

        paginator = self.pagination_class()
        exams = Exam.objects.filter(is_active=True).order_by("-id")
        filtered_data = ExamFilterSet(request.GET, queryset=exams)

        search_term = request.GET.get("search", None)
        queryset = filtered_data.qs

        if search_term:
            queryset = queryset.filter(
                Q(name__icontains=search_term)
                | Q(admission_test__name__icontains=search_term)
            )

        page = paginator.paginate_queryset(queryset, request)
        if page is not None:
            serializer = ExamSerializer(page, many=True, context={"request": request})
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "Exams successfully retrieved.",
                    "data": paginated_response.data,
                },
                status=status.HTTP_200_OK,
            )
        serializer = ExamSerializer(queryset, many=True, context={"request": request})
        return Response(
            {"message": "Exams successfully retrieved.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To POST Exam.",
        description="""
        This API is to create Exam.
        """,
        request=ExamSerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["create"]
        module_code = "live_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ExamSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Exam created successfully.", "data": serializer.data},
                status=status.HTTP_201_CREATED,
            )
        else:
            raise ValidationError(serializer.errors, status.HTTP_400_BAD_REQUEST)


class ExamDetailView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Exam.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific Exam",
        description="""
        This API is to get the specific Exam based on id provided on the url.
        """,
        request=ExamSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = ExamSerializer(self.get_object(), context={"request": request})
        return Response(
            {"message": "Exam detail successfully retrieved.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE a Specific Exam",
        description="""
        This API is to update the details of a particular Exam based on id provided on the url.
        """,
        request=ExamSerializer,
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "live_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ExamSerializer(
            instance=self.get_object(),
            data=request.data,
            partial=True,
            context={"request": request},
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {"message": "Exam detail successfully updated.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE a Specific Exam",
        description="""
        This API is to delete the specific AdmissionTest based on id provided on the url.
        """,
        request=ExamSerializer,
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["delete"]
        module_code = "live_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        instance = self.get_object()

        # checking if exam has already begun
        # exam_date_time = timezone.make_aware(
        #     datetime.combine(instance.date, instance.start_time),
        #     timezone.get_current_timezone(),
        # )
        # current_date_time = timezone.localtime()
        # if exam_date_time <= current_date_time:
        #     raise ValidationError(
        #         {"message": "Cannot delete exams that have begun/ended.", "data": []}
        #     )

        if instance.is_active:
            instance.is_active = False
            instance.save()
        else:
            instance.is_active = True
            instance.save()
        return Response(
            {
                "message": "Exam deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ExamAttemptStudentListCreateView(CheckModulePermissionMixin, APIView):
    serializer_class = ExamAttemptSerializer
    permission_classes = []

    def get_queryset(self):
        return ExamAttempt.objects.select_related("user").filter(user=self.request.user)

    @extend_schema(
        operation_id="API To GET a List of Exam Attempts.",
        description="""
        This API allows students to retrieve the list of all their Exam Attempts.
        """,
        request=ExamAttemptSerializer,
    )
    def get(self, request):
        logger.info("GET request received for ExamAttemptStudentListCreateView.")
        queryset = self.get_queryset()
        serializer = self.serializer_class(
            instance=queryset, many=True, context={"request": request}
        )
        if queryset.exists():
            logger.info(
                "Exam Attempts retrieved successfully for user: %s", request.user
            )
            return Response(
                {
                    "message": "Exam Attempts retrieved successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        else:
            logger.warning("No Exam Attempts found for user: %s", request.user)
            return Response(
                {"message": "No Exam Attempts found.", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="API To create Exam Attempts.",
        description="""
        This API is to create Exam Attempt when a student gives an exam.
        """,
        request=ExamAttemptSerializer,
    )
    def post(self, request, *args, **kwargs):
        logger.info("POST request received for ExamAttemptStudentListCreateView.")
        existing_attempt = ExamAttempt.objects.filter(
            user=request.user, exam_id=request.data.get("exam")
        ).first()
        if existing_attempt:
            if not existing_attempt.submission_time:
                logger.info(
                    "Existing Exam Attempt found for user: %s, exam: %s",
                    request.user,
                    request.data.get("exam"),
                )
                data = {
                    "id": existing_attempt.id,
                    "exam_details": ExamSerializer(
                        existing_attempt.exam, context={"request": request}
                    ).data,
                    "user_details": {"email": existing_attempt.user.email},
                    "submission_time": existing_attempt.submission_time,
                    "created_at": existing_attempt.created_at,
                }
                return Response(
                    {
                        "message": "The user has already made an attempt for this exam!",
                        "data": data,
                    },
                    status=status.HTTP_200_OK,
                )
            else:
                raise ValidationError(
                    {"detail": "Cannot create an exam attempt, Exam already submitted!"}
                )
        else:
            serializer = self.serializer_class(
                data=request.data, context={"request": request}
            )
            if serializer.is_valid():
                serializer.save(user=request.user)
                logger.info(
                    "Exam Attempt created successfully for user: %s", request.user
                )
                return Response(
                    {
                        "message": "Exam Attempt created successfully.",
                        "data": serializer.data,
                    },
                    status=status.HTTP_201_CREATED,
                )
            else:
                logger.error(
                    "Error creating Exam Attempt for user: %s, errors: %s",
                    request.user,
                    serializer.errors,
                )
                return Response(serializer.errors)


class ExamAttemptStudentDetailView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = ExamAttempt.objects.filter(user=self.request.user)
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific Exam Attempt",
        description="""
        This API allows a student to view their specific Exam Attempt.
        """,
        request=ExamAttemptSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = ExamAttemptSerializer(
            self.get_object(), context={"request": request}
        )
        return Response(
            {
                "message": "Exam Attempt detail successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To update Exam Attempt with submission time.",
        description="""
        This API is to update the submission time when a student submits the exam.
        """,
        request=ExamAttemptSerializer,
    )
    def patch(self, request, *args, **kwargs):
        exam_attempt_id = kwargs.get("pk")

        serializer = ExamAttemptSerializer(
            instance=self.get_object(),
            data={},
            partial=True,
            context={"request": request, "exam_attempt_id": exam_attempt_id},
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Exam submitted successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ExamAttemptAdminViewSet(CheckModulePermissionMixin, ModelViewSet):
    queryset = ExamAttempt.objects.all()
    serializer_class = ExamAttemptSerializer
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="List Exam Attempt",
        description="This API allows Admin to list all Exam Attempts ",
        responses={200: ExamAttemptSerializer},
    )
    def list(self, request, *args, **kwargs):
        try:
            response = super().list(request, *args, **kwargs)
            return Response(
                {
                    "message": "Exam Attempt retrieved successfully.",
                    "data": response.data,
                }
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="List single Exam Attempt",
        description="This API allows Admin to retrive a single Exam Attempt",
        responses={200: ExamAttemptSerializer},
    )
    def retrieve(self, request, *args, **kwargs):
        try:
            response = super().retrieve(request, *args, **kwargs)
            return Response(
                {
                    "message": "Exam Attempt retrieved successfully.",
                    "data": response.data,
                }
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

    @extend_schema(
        operation_id="Update all fields in Exam Attempt",
        description="This API is for Admin to update all fields in Exam Attempt",
        responses={200: ExamAttemptSerializer},
    )
    def update(self, request, *args, **kwargs):
        try:
            response = super().update(request, *args, **kwargs)
            return Response(
                {
                    "message": "Exam Attempt updated successfully.",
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
        operation_id="Partial update Exam Attempt",
        description="This API is for Admin to make partial update in Exam Attempt",
        responses={200: ExamAttemptSerializer},
    )
    def partial_update(self, request, *args, **kwargs):
        try:
            response = super().partial_update(request, *args, **kwargs)
            return Response(
                {
                    "message": "Exam Attempt set partially updated successfully.",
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
        operation_id="Delete Exam Attempt",
        description="This API is for deleting Exam Attempt",
        responses={200: None},
    )
    def destroy(self, request, *args, **kwargs):
        try:
            response = super().destroy(request, *args, **kwargs)
            return Response(
                {
                    "message": "Exam Attempt set deleted successfully.",
                    "data": response.data,
                },
                status=status.HTTP_204_NO_CONTENT,
            )
        except Exception:
            return Response(
                {"message": "No data found", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )


class ExamRequestListView(CheckModulePermissionMixin, APIView):
    """
    Allows listing of exam requests. Listings all the exam requests from the
    record can only be done by Admin.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API To GET Exam Request",
        description="""
        This API is to retrieve the list of Exam Requests.
        """,
        request=ExamRequestSerializer,
        summary="SS-EX-01",
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "upcoming_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_id = kwargs.get("exam_id")

        try:
            exam = Exam.objects.get(pk=exam_id)
        except Exam.DoesNotExist:
            return Response(
                {"message": "Exam does not exist", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

        exam_request = (
            ExamRequest.objects.filter(exam=exam, is_active=True)
            .prefetch_related("exam_request_exam_admit_card")
            .select_related("user")
            .order_by("-id")
            .annotate(
                exam_request_id=F("id"),
                roll_no=F("exam_request_exam_admit_card__roll_no"),
                status=F("is_approved"),
                email=F("user__email"),
                phone_number=F("user__student_profile__phone_number"),
                address=F("user__student_profile__address"),
                registration_number=F("user__student_profile__registration_number"),
                full_name=Concat(
                    F("user__student_profile__first_name"),
                    Value(" "),
                    Coalesce(F("user__student_profile__middle_name"), Value("")),
                    Value(" "),
                    F("user__student_profile__last_name"),
                    output_field=CharField(),
                ),
                education_level=F("user__student_profile__education_level__name"),
            )
            .values(
                "exam_request_id",
                "roll_no",
                "status",
                "email",
                "phone_number",
                "address",
                "registration_number",
                "full_name",
                "education_level",
                "remarks",
            )
        )
        count = ExamRequest.objects.filter(exam=exam, is_active=True).count()
        exam_set = ExamSet.objects.filter(exam=exam).first()
        return Response(
            {
                "message": "Exam Requests successfully retrieved.",
                "data": {
                    "exam_requests": exam_request,
                    "count": count,
                    "question_set": exam_set.question_set.name if exam_set else None,
                    "university": exam.admission_test.university.name,
                    "exam_name": exam.name,
                    "exam_type": exam.type,
                    "exam_date": exam.date,
                },
            },
            status=status.HTTP_200_OK,
        )


class ExamRequestCreateView(CheckModulePermissionMixin, APIView):

    """Allows creating an exam request by authenticated users / students."""

    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API To Post Exam Request",
        description="""
        This API is to create Exam Request when for exam admin card.
        """,
        request=ExamRequestSerializer,
        summary="SS-EX-01",
    )
    def post(self, request, *args, **kwargs):
        serializer = ExamRequestSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Exam Request successfully created.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        else:
            raise ValidationError(serializer.errors, status.HTTP_400_BAD_REQUEST)


class ExamRequestDetailView(CheckModulePermissionMixin, APIView):
    """
    This view allows updating, retrieving and deleting exam request data accoring to the id
    provided in the url. To update or delete exam requests, the user must have the role of an
    Admin. To retrieve specific data of an exam request, the user needs to be authenticated.
    """

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = ExamRequest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific Exam Request",
        description="""
        This API is to get the specific Exam Request based on id provided on the url.
        """,
        request=ExamRequestSerializer,
        summary="SS-EX-01",
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "upcoming_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ExamRequestSerializer(self.get_object())
        return Response(
            {
                "message": "Exam Request detail successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE a Specific Exam Request",
        description="""
        This API is to update the details of a particular Exam Request based on id provided on the url.
        """,
        request=ExamRequestSerializer,
        summary="SS-EX-01",
    )
    def patch(self, request, *args, **kwargs):
        if request.user.role.workspace != WorkSpaceChoices.STUDENT:
            required_permissions = ["update"]
            module_code = "upcoming_exam"

            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        serializer = ExamRequestSerializer(
            instance=self.get_object(), data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "Exam Request detail successfully updated.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE a Specific Exam Request",
        description="""
        This API is to delete the specific ExamRequest based on id provided on the url.
        """,
        request=ExamRequestSerializer,
        summary="SS-EX-01",
    )
    def delete(self, request, *args, **kwargs):
        if request.user.role.workspace != WorkSpaceChoices.STUDENT:
            required_permissions = ["delete"]
            module_code = "upcoming_exam"

            has_permission, error_response = self.has_permission(
                request, module_code, required_permissions
            )
            if not has_permission:
                return error_response

        instance = self.get_object()
        if instance.is_approved == ExamRequestStatus.PENDING:
            instance.is_active = False
            instance.save()
            return Response(
                {
                    "message": "Exam Request deleted from record successfully.",
                    "data": [],
                },
                status=status.HTTP_200_OK,
            )
        elif instance.is_approved == ExamRequestStatus.DECLINED:
            raise ValidationError(
                {"not_found": "Exam request has already been declined."}
            )
        else:
            raise ValidationError(
                {"not_found": "Exam request has already been approved."}
            )


class ExamRequestApprovalView(CheckModulePermissionMixin, APIView):
    """
    This view allows the admin to approve exam requests made by the user. The admin can
    update the "is_approved" attribute to either true or false.
    """

    permission_classes = []

    def get_queryset(self):
        qs = ExamRequest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To approve a Specific Exam Request",
        description=""".
        This API is to approve an exam request based on the id provided on the url.
        """,
        request=ExamRequestApprovalSerializer,
        summary="SS-EX-01",
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "upcoming_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_request = self.get_object()
        serializer = ExamRequestApprovalSerializer(
            instance=self.get_object(),
            data=request.data,
            partial=True,
            context={"user": request.user},
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        send_notification_to_user_or_group(
            user_id=self.get_object().user.id,
            title="Exam approval",
            body=f"Exam request for {exam_request.exam.name} has been "
            f"{'approved' if request.data.get('is_approved') == 'ap' else 'declined'}",
        )
        return Response(
            {
                "message": "Exam Request approval updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ExamListByEducationLevelView(CheckModulePermissionMixin, ListAPIView):
    queryset = Exam.objects.filter(is_active=True)
    serializer_class = ExamSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend]
    filterset_class = LiveExamFilterSet
    """
    API to list all the exams by education level
    """

    @extend_schema(
        operation_id="API to list all the exams by the education level",
        description="API to list all the exams by the education level",
        summary="SS-EX-01",
        request=ExamSerializer,
        responses={200: ExamSerializer},
        parameters=[
            OpenApiParameter(
                name="start_date",
                description="Start Date",
                required=False,
                type=OpenApiTypes.DATE,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="end_date",
                description="End Date",
                required=False,
                type=OpenApiTypes.DATE,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="exam_type",
                description="The type of exam (on/ph)",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request):
        try:
            education_level_id = request.user.student_profile.education_level.id
            current_date = timezone.now().date()
            three_days_ago = current_date - timezone.timedelta(days=3)
            exam_type = request.GET.get("exam_type")
            exams = self.filter_queryset(
                self.queryset.filter(
                    Q(type=exam_type) if exam_type else Q(),
                    admission_test__education_level__id=education_level_id,
                )
                .filter(
                    Q(date__gt=current_date)
                    | Q(date__gte=three_days_ago, date__lte=current_date)
                )
                .order_by("-id")
            )
            serializer = self.serializer_class(
                exams, many=True, context={"request": request}
            )
            return Response(
                {
                    "message": "Exam fetched successfully!",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        except Exception:
            return Response(
                {
                    "message": "Exam couldn't be fetched, check education level in student!",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )


class ExamListByAdmissionTestView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    """
    API to list all the exams by admission test
    """

    @extend_schema(
        operation_id="API to list all the exams by the admission test",
        description="API to list all the exams by the admission test",
        summary="SS-EX-01",
        request=ExamSerializer,
        responses={200: ExamSerializer},
    )
    def get(self, request, admission_test):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_by_admission_test_query = Exam.objects.filter(
            admission_test=admission_test
        )
        serializer = ExamSerializer(
            exam_by_admission_test_query, many=True, context={"request": request}
        )
        return Response(
            {
                "message": "Exam fetched as per admission test successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class UpcomingExamsAdminView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = ExamFilterSet
    search_fields = ["name", "admission_test"]
    """
    API to fetch the upcoming exams for students
    """

    @extend_schema(
        operation_id="API to list all the upcoming exams for admin",
        description="API to list all the upcoming exams for admin",
        summary="SS-EX-01",
        request=ExamSerializer,
        responses={200: ExamSerializer},
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the upcoming exams for admin",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the exam",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="admission_test",
                description="Admission Test related to the exam",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request):
        required_permissions = ["read"]
        module_code = "upcoming_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        current_datetime = timezone.localtime()
        current_date = current_datetime.date()
        current_time = current_datetime.time()

        upcoming_exams = Exam.objects.filter(
            Q(is_active=True),
            Q(date__gt=current_date) | Q(date=current_date, end_time__gt=current_time),
        ).order_by("-id")

        filtered_data = ExamFilterSet(request.GET, queryset=upcoming_exams)

        search_term = request.GET.get("search", None)
        if search_term:
            filtered_data = filtered_data.qs.filter(
                Q(name__icontains=search_term)
                | Q(admission_test__name__icontains=search_term)
            )
            serializer = ExamSerializer(
                filtered_data, many=True, context={"request": request}
            )
        else:
            serializer = ExamSerializer(
                filtered_data.qs, many=True, context={"request": request}
            )
        return Response(
            {
                "message": "Upcoming Exams fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class UpcomingExamsStudentView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    """
    API to fetch the upcoming exams for students"""

    @extend_schema(
        operation_id="API to list all the approved upcoming exams for student",
        description="API to list all the approved upcoming exams for student",
        summary="SS-EX-01",
        request=ExamSerializer,
        responses={200: ExamSerializer},
    )
    def get(self, request):
        required_permissions = ["read"]
        module_code = "upcoming_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        try:
            education_level_id = request.user.student_profile.education_level.id
        except Exception:
            return Response(
                {
                    "message": "Education level not available!",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        approved_exam_requests = ExamRequest.objects.filter(
            user=request.user, is_approved="ap", has_attempted=False
        )
        if not approved_exam_requests.exists():
            return Response(
                {
                    "message": "Approved exam requests couldn't be fetched!",
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        exams = Exam.objects.filter(
            id__in=approved_exam_requests.values_list("exam_id", flat=True),
            admission_test__education_level__id=education_level_id,
        ).order_by("-id")

        upcoming_exams = [
            exam
            for exam in exams
            if timezone.make_aware(datetime.combine(exam.date, exam.start_time))
            > timezone.now()
        ]
        serializer = ExamSerializer(
            upcoming_exams, many=True, context={"request": request}
        )
        return Response(
            {
                "message": "Upcoming Exams fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class AdmitCardView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API to get AdmitCard",
        description="""
        This API is to fetch details for generating Admit Card
        """,
        summary="SS-AC-01",
    )
    def get(self, request, *args, **kwargs):
        exam_id = kwargs.get("exam_id")

        try:
            exam = Exam.objects.get(pk=exam_id)
        except Exam.DoesNotExist:
            return Response(
                {"message": "Exam does not exist", "data": {}},
                status=status.HTTP_404_NOT_FOUND,
            )

        user = request.user
        if not user.student_profile.profile_picture:
            raise ValidationError(
                {
                    "errors": "Please upload a valid profile picture before requesting an admit card."
                }
            )

        admit_card_details = (
            ExamAdmitCard.objects.filter(exam=exam, user=user)
            .prefetch_related("test_course", "user__student_profile")
            .annotate(
                exam_admit_card=F("id"),
                registration_number=F("user__student_profile__registration_number"),
                symbol_no=F("roll_no"),
                student_name=Concat(
                    F("user__student_profile__first_name"),
                    Value(" "),
                    Coalesce(F("user__student_profile__middle_name"), Value("")),
                    Value(" "),
                    F("user__student_profile__last_name"),
                    output_field=CharField(),
                ),
                photo=Coalesce(
                    F("user__student_profile__profile_picture"),
                    Value(""),
                    output_field=ImageField(),
                ),
                gender=F("user__student_profile__gender"),
                date_of_birth=F("user__student_profile__dob"),
                course=F("exam__admission_test__test_course__course__name"),
                exam_name=F("exam__name"),
                exam_date=F("exam__date"),
                exam_time=F("exam__start_time"),
                exam_center=F("exam__exam_center__name"),
                exam_instructions=F("exam__instructions"),
            )
            .values(
                "exam_admit_card",
                "registration_number",
                "symbol_no",
                "student_name",
                "photo",
                "gender",
                "date_of_birth",
                "course",
                "exam_name",
                "exam_date",
                "exam_time",
                "exam_center",
                "exam_instructions",
            )
        )
        return Response(
            {
                "message": "Admit card details successfully retrieved.",
                "data": admit_card_details.first(),
            },
            status=status.HTTP_200_OK,
        )


class ExamRequestUpdateAttemptView(APIView):
    @extend_schema(
        operation_id="API for updating the attendance",
        description="This API is for updating if the user is absent or present",
        summary="SS-RS-01",
        request=ExamRequestUpdateAttemptSerializer,
        responses={200: ExamRequestUpdateAttemptSerializer},
    )
    def patch(self, request, exam_request_id):
        try:
            exam_request = ExamRequest.objects.get(pk=exam_request_id)
        except ExamRequest.DoesNotExist:
            return Response(
                {"error": "ExamRequest not found"}, status=status.HTTP_404_NOT_FOUND
            )

        serializer = ExamRequestUpdateAttemptSerializer(
            exam_request, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ExamRequestBulkApprovalView(CheckModulePermissionMixin, APIView):
    """
    This view allows the admin to approve multiple exam requests made by the user. The admin can
    update the "is_approved" attribute to either approved or declined.
    """

    def get_queryset(self):
        qs = ExamRequest.objects.all()
        return qs

    permission_classes = []

    @extend_schema(
        operation_id="API To approve multiple Exam Request at once",
        description="""
        This API approves multiple or single exam requests based on the id provided from the body.
        """,
        request=ExamRequestBulkApprovalSerializer,
        summary="SS-EX-01",
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "upcoming_exam"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ExamRequestBulkApprovalSerializer(
            data=request.data,
            context={"user": request.user},
        )
        serializer.is_valid(raise_exception=True)
        serializer.update()
        return Response(
            {
                "message": "Exam Request approval updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ExamStudentListView(ListAPIView):
    queryset = Exam.objects.filter(is_active=True)
    serializer_class = ExamStudentListSerializer
    permission_classes = []
    filter_backends = [DjangoFilterBackend]
    """
    API to list all the exams for unauthenticated users.
    """

    @extend_schema(
        operation_id="API to list all the exams for unauthenticated users",
        description="API to list all the exams for unauthenticated users",
        summary="SS-EX-01",
        request=ExamStudentListSerializer,
        responses={200: ExamStudentListSerializer},
        parameters=[
            OpenApiParameter(
                name="exam_type",
                description="The type of exam (on/ph)",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request):
        current_date = timezone.now().date()
        three_days_ago = current_date - timezone.timedelta(days=3)
        exam_type = request.GET.get("exam_type")
        exams = (
            self.queryset.filter(
                Q(type=exam_type) if exam_type else Q(),
            )
            .filter(
                Q(date__gt=current_date)
                | Q(date__gte=three_days_ago, date__lte=current_date)
            )
            .order_by("-id")
        )
        serializer = self.serializer_class(
            exams, many=True, context={"request": request}
        )
        return Response(
            {
                "message": "Exam fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

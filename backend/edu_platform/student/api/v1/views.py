from django.db import transaction
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema
from rest_framework import filters, status
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.core.permissions import AdminOnly
from edu_platform.core.utils import get_or_not_found
from edu_platform.student.api.v1.filters import StudentFilterSet
from edu_platform.student.api.v1.serializers import (
    EditStudentNameSerializer,
    EducationLevelSerializer,
    StudentProfileSerializer,
    StudentRegistrationSerializer,
    UpdateUserStatusSerializer,
)
from edu_platform.student.models import EducationLevel, StudentProfile, User
from edu_platform.users.mixins import CheckModulePermissionMixin


class StudentRegistrationView(APIView):
    serializer_class = StudentRegistrationSerializer
    permission_classes = []

    @extend_schema(
        operation_id="API To Create Student Registration",
        description="API To Create Student Registration",
        request=StudentRegistrationSerializer,
    )
    @transaction.atomic
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(
            data=request.data, context={"request": request}
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Registration Successful! \
            Please enter the OTP that has been sent to your Email/Phone Number to verify your account.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )


class StudentProfileDetailView(CheckModulePermissionMixin, APIView):
    serializer_class = StudentProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return get_or_not_found(self.get_queryset(), user=self.request.user)

    def get_queryset(self):
        qs = StudentProfile.objects.select_related("user").all()
        return qs

    @extend_schema(
        operation_id="API To Retrieve Student Details",
        description="API To Retrieve Student Details",
        request=StudentProfileSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = self.serializer_class(instance=self.get_object())
        return Response(
            {
                "message": "Student details retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Update Student Details",
        description="API To Update Student Details",
        request=StudentProfileSerializer,
    )
    def patch(self, request, *args, **kwargs):
        serializer = self.serializer_class(
            data=request.data, instance=self.get_object(), partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Profile updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(
            {
                "message": "Profile update failed!",
                "data": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


class StudentListView(CheckModulePermissionMixin, ListAPIView):
    serializer_class = StudentProfileSerializer
    permission_classes = []
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_class = StudentFilterSet
    search_fields = [
        "user__email",
        "first_name",
        "middle_name",
        "last_name",
        "phone_number",
    ]

    def get_queryset(self):
        qs = StudentProfile.objects.select_related("user").all().order_by("id")
        return qs

    @extend_schema(
        operation_id="API To GET List of Students",
        description="""
        This API is to retrieve the list of all registered students.
        """,
        request=StudentProfileSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "user_management"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        response = self.list(request, *args, **kwargs)
        total_active_students = self.get_queryset().filter(user__is_active=True).count()
        response.data["total_active_students"] = total_active_students
        return Response(
            {
                "message": "Students list successfully retrieved.",
                "data": response.data,
            },
            status=status.HTTP_200_OK,
        )


class StudentDetailView(CheckModulePermissionMixin, APIView):
    serializer_class = StudentProfileSerializer
    permission_classes = []
    queryset = StudentProfile.objects.select_related("user").all()

    def get_object(self):
        return get_or_not_found(self.queryset, id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API to retrieve a particular student",
        description="API to retrieve a particular student",
        request=StudentProfileSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "student_profile"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.serializer_class(instance=self.get_object())
        return Response(
            {
                "message": "Student details retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class StudentAccountStatusUpdateView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    serializer_class = UpdateUserStatusSerializer

    def get_queryset(self):
        return User.objects.all()

    def get_object(self):
        return get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API To Change Student Account Status",
        description="API To Change Student Account Status",
        request=UpdateUserStatusSerializer,
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        module_code = "user_management"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.serializer_class(
            instance=self.get_object(), data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "Student account status changed successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class EducationLevelCreateListView(APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = []
        else:
            self.permission_classes = [AdminOnly]
        return super().get_permissions()

    @extend_schema(
        operation_id="API To GET Education Levels.",
        description="""
        This API is to get Education Levels.
        """,
        request=EducationLevelSerializer,
    )
    def get(self, request, *args, **kwargs):
        education_levels = EducationLevel.objects.all()
        serializer = EducationLevelSerializer(education_levels, many=True)
        return Response(
            {
                "message": "Education level successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To POST Education Level.",
        description="""
        This API is to create Education Level.
        """,
        request=EducationLevelSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = EducationLevelSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Education Level created successfuly",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )


class EducationLevelDetailView(APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = []
        else:
            self.permission_classes = [AdminOnly]
        return super().get_permissions()

    def get_queryset(self):
        qs = EducationLevel.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific Education Level",
        description="""
        This API is to get the specific Education Level based on id provided on the url.
        """,
        request=EducationLevelSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = EducationLevelSerializer(self.get_object())
        return Response(
            {
                "message": "Education Level detail successfully retrieved",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE a Specific Education Level",
        description="""
        This API is to update the details of a particular Education Level based on id provided on the url.
        """,
        request=EducationLevelSerializer,
    )
    def patch(self, request, *args, **kwargs):
        serializer = EducationLevelSerializer(
            instance=self.get_object(), data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Education Level detail successully updated.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE a Specific Education Level",
        description="""
        This API is to delete the specific Education Level based on id provided on the url.
        """,
        request=EducationLevelSerializer,
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.delete()
        return Response(
            {
                "message": "Education level deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class StudentNameEditView(APIView):
    @extend_schema(
        operation_id="API To UPDATE a Student User's Name",
        description="""
        This API is to update the first_name, middle_name and last_name of a student user.
        """,
        request=EditStudentNameSerializer,
    )
    def patch(self, request, *args, **kwargs):
        user_id = kwargs.get("pk")
        student_qs = StudentProfile.objects.all()
        student = get_or_not_found(student_qs, id=user_id)
        serializer = EditStudentNameSerializer(
            instance=student, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Student detail updated successfully.", "data": serializer.data}
        )

    def get(self, request, *args, **kwargs):
        user_id = kwargs.get("pk")
        student_qs = StudentProfile.objects.all()
        student = get_or_not_found(student_qs, id=user_id)
        serializer = EditStudentNameSerializer(student)
        return Response(
            {
                "message": "Student detail retrieved successfully.",
                "data": serializer.data,
            }
        )


class DeactivateStudentView(APIView):
    permission_classes = [IsAuthenticated]
    serializer_class = UpdateUserStatusSerializer

    @extend_schema(
        operation_id="API To Change Student Account Status",
        description="API To Change Student Account Status",
        request=UpdateUserStatusSerializer,
    )
    def patch(self, request, *args, **kwargs):
        user = request.user
        serializer = self.serializer_class(
            instance=user, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=user)
        return Response(
            {
                "message": "Student account status changed successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

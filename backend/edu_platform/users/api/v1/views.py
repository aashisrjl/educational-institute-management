from django.contrib.auth.tokens import default_token_generator
from django.db.models import Q
from django.http.response import HttpResponse
from django.shortcuts import render
from django.utils.http import urlsafe_base64_decode
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import filters, status
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenRefreshView

from edu_platform.common.api.v1.serializers import ClaimRequestSerializer
from edu_platform.common.model_choices import ClaimRequestStatus
from edu_platform.common.models import ClaimRequest
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.users.api.v1.filters import UserFilterSet
from edu_platform.users.api.v1.serializers import (
    CustomTokenRefreshSerializer,
    InternalUserResetPasswordSerializer,
    InternalUserSerializer,
    ModuleSerializer,
    PasswordChangeSerializer,
    ReCaptchaSerializer,
    RequestPasswordResetSerializer,
    ResendOTPSerializer,
    ResetPasswordSerializer,
    RoleModulePermissionSerializer,
    RoleSerializer,
    SendVerificationMailSerializer,
    UserLoginSerializer,
    VerifyOTPSerializer,
)
from edu_platform.users.mixins import CheckModulePermissionMixin
from edu_platform.users.model_choices import WorkSpaceChoices
from edu_platform.users.models import Module, Role, RoleModulePermission, User

# User = get_user_model()


class UserLoginView(APIView):
    serializer_class = UserLoginSerializer
    permission_classes = []

    @extend_schema(
        operation_id="API To Login The User",
        description="API To Login The User",
        summary="EP-US-01",
        request=UserLoginSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(
            {
                "message": "User successfully logged in.",
                "data": serializer.validated_data,
            },
            status=status.HTTP_200_OK,
        )


class InitAPIView(APIView):
    @extend_schema(
        operation_id="Init API To fetch user detail",
        description="Init API To fetch user detail",
    )
    def get(self, request):
        user = request.user
        role = user.role
        module_permissions = (
            RoleModulePermission.objects.filter(role=role)
            .select_related("module")
            .values_list("module__code", "permissions")
        )
        permissions = dict(module_permissions)
        user_info = {
            "role": role.workspace,
            "role_code": role.code,
            "permissions": permissions,
        }
        if role.workspace == WorkSpaceChoices.COLLEGE and hasattr(user, "college_user"):
            user_info["id"] = user.college_user.slug
            user_info["name"] = user.college_user.name
        elif role.workspace == WorkSpaceChoices.SCHOOL and hasattr(user, "user_school"):
            user_info["id"] = user.user_school.slug
            user_info["name"] = user.user_school.name

        return Response(
            {"message": "User details retrieved successfully! ", "data": user_info}
        )


class RefreshTokenView(TokenRefreshView):
    serializer_class = CustomTokenRefreshSerializer

    @extend_schema(
        operation_id="API To Refresh Token",
        description="API To Refresh Token",
    )
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(
            {
                "message": "Token successfully refreshed.",
                "data": serializer.validated_data,
            },
            status=status.HTTP_200_OK,
        )


class PasswordChangeView(APIView):
    serializer_class = PasswordChangeSerializer

    @extend_schema(
        operation_id="API To Change Password For User",
        description="API To Change Password For User",
        request=PasswordChangeSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(
            data=request.data, instance=request.user, context={"request": request}
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Password changed successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class SendMailVerificationView(APIView):
    serializer_class = SendVerificationMailSerializer
    permission_classes = []
    # throttle_classes = [
    #     ScopedRateThrottle,
    # ]
    # throttle_scope = "resend_verification_mail"

    @extend_schema(
        operation_id="API To Send Verification Mail",
        description="API To Send Verification Mail",
        request=SendVerificationMailSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(
            data=request.data, context={"request": request}
        )
        serializer.is_valid(raise_exception=True)
        if serializer.validated_data.get("email"):
            # doing this so that the user does not know if the user is registered or not
            serializer.send_verification_mail()
        return Response(
            {"message": "Verification mail successfully sent.", "data": []},
            status=status.HTTP_200_OK,
        )


class VerifyEmailView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To Verify Email",
        description="API To Verify Email Sent to the User",
    )
    def get(self, request, uidb64, token, *args, **kwargs):
        try:
            uid = urlsafe_base64_decode(uidb64).decode()
            user = User._default_manager.get(pk=uid)
        except (TypeError, ValueError, OverflowError, User.DoesNotExist):
            user = None
        if user is not None and default_token_generator.check_token(user, token):
            user.is_active = True
            user.email_verified = True
            user.save()
            return render(request, "users/activation_success.html")
        return HttpResponse("The token is invalid")


class RequestResetPasswordView(APIView):
    serializer_class = RequestPasswordResetSerializer
    permission_classes = []

    @extend_schema(
        operation_id="API To Send Reset Password Link",
        description="API To Send Reset Password Link",
        request=RequestPasswordResetSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(
            {
                "message": "Password reset code send successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class VerifyEmailOTP(APIView):
    serializer_class = VerifyOTPSerializer
    permission_classes = []

    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Email OTP verified successfully.", "data": []},
            status=status.HTTP_200_OK,
        )


class ResetPasswordView(APIView):
    serializer_class = ResetPasswordSerializer
    permission_classes = []

    @extend_schema(
        operation_id="API To Confirm Reset Password",
        description="API To Confirm Reset Password",
        request=ResetPasswordSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(
            data=request.data,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Password reset successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ResendOTPView(APIView):
    serializer_class = ResendOTPSerializer
    permission_classes = []

    @extend_schema(
        operation_id="API To Resend OTP for Account Verification",
        description="API To Resend OTP for Account Verification",
        request=ResendOTPSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(
            data=request.data,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "OTP sent successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ReCaptchaView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To Send ReCaptcha Token For Validation",
        description="API To Send ReCaptcha Token For Validation",
        request=ReCaptchaSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = ReCaptchaSerializer(
            data=request.data, context={"request": request}
        )
        serializer.is_valid(raise_exception=True)
        return Response(
            {"message": "Captcha successfully verified", "data": serializer.data}
        )


class AssignRoleModulePermissionAPIView(APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API for assigning the role and permission to user",
        request={
            "application/json": {
                "type": "object",
                "properties": {
                    "role_id": {"type": "integer", "example": 1},
                    "module_id": {"type": "integer", "example": 101},
                    "permissions": {
                        "type": "array",
                        "items": {"type": "string"},
                        "example": ["read", "create", "delete"],
                    },
                },
                "required": ["role_id", "module_id", "permissions"],
            }
        },
    )
    def post(self, request, *args, **kwargs):
        role_id = request.data.get("role_id")
        module_id = request.data.get("module_id")
        permissions = request.data.get("permissions")

        role = Role.objects.get(id=role_id)
        module = Module.objects.get(id=module_id)

        role_module_permission, created = RoleModulePermission.objects.get_or_create(
            role=role, module=module
        )
        role_module_permission.permissions = permissions
        role_module_permission.save()

        if created:
            return Response(
                {"message": "Permissions assigned successfully"},
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(
                {"message": "Permissions updated successfully"},
                status=status.HTTP_200_OK,
            )


class RoleModulePermissionDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        role_id = self.kwargs.get("role_id")
        module_id = self.kwargs.get("module_id")
        role_module_permission = RoleModulePermission.objects.filter(
            role=role_id, module=module_id
        ).first()
        serializer = RoleModulePermissionSerializer(role_module_permission)
        return Response(
            {
                "message": "Role Module Permissions details retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class AdminDashboardAPIView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        required_permissions = ["view_student_count"]
        module_code = "admin_dashboard"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        # Logic for viewing total students
        return Response(
            {"message": "You have access to view total students"},
            status=status.HTTP_200_OK,
        )

    def post(self, request, *args, **kwargs):
        required_permissions = ["edit_total_students"]
        module_code = "admin_dashboard"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        # Logic for editing total students
        return Response(
            {"message": "You have access to edit total students"},
            status=status.HTTP_200_OK,
        )

    def delete(self, request, *args, **kwargs):
        required_permissions = ["delete_total_students"]
        module_code = "admin_dashboard"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        # Logic for deleting total students
        return Response(
            {"message": "You have access to delete total students"},
            status=status.HTTP_200_OK,
        )


class ModuleAvailablePermissionView(APIView):
    @extend_schema(
        operation_id="API To GET Modules",
        description="API to retrieve modules along with their required permissions.",
        summary="SS-Module-01",
        request=ModuleSerializer,
        responses=ModuleSerializer,
    )
    def get(self, request, *args, **kwargs):
        module_qs = Module.objects.all()
        serializer = ModuleSerializer(module_qs, many=True)
        return Response(
            {
                "message": "Module with available permissions retrieved  successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class RoleCreateListView(APIView):
    @extend_schema(
        operation_id="API To GET Roles",
        description="API to retrieve roles",
        summary="SS-Role-01",
        request=RoleSerializer,
        responses=RoleSerializer,
    )
    def get(self, request, *args, **kwargs):
        role_qs = Role.objects.all().order_by("id")
        serializer = RoleSerializer(role_qs, many=True)
        return Response(
            {"message": "Roles retrieved successully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To POST Roles",
        description="API to create roles",
        summary="SS-Role-02",
        request=RoleSerializer,
        responses=RoleSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = RoleSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Role created successfully.", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )


class RoleDetailView(APIView):
    def get_queryset(self):
        qs = Role.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET Individual Roles",
        description="API to retrieve individual roles.",
        summary="SS-Role-03",
        request=RoleSerializer,
        responses=RoleSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = RoleSerializer(self.get_object())
        return Response(
            {"message": "Role detail retrieved successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To PATCH Individual Roles",
        description="API to update role details based on the id provided in the url.",
        summary="SS-Role-04",
        request=RoleSerializer,
        responses=RoleSerializer,
    )
    def patch(self, request, *args, **kwargs):
        serializer = RoleSerializer(
            data=request.data, instance=self.get_object(), partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Role detail updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE Individual Roles",
        description="API to delete roles by the id provided in the url.",
        summary="SS-Role-05",
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.delete()
        return Response(
            {"message": "Role deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class RoleModulePermissionCreateListView(APIView):
    @extend_schema(
        operation_id="API To GET Role Module Permissions",
        description="API to retrieve permissions given to roles based on modules.",
        summary="SS-RoleModulePermissions-01",
        request=RoleModulePermissionSerializer,
        responses=RoleModulePermissionSerializer,
    )
    def get(self, request, *args, **kwargs):
        qs = RoleModulePermission.objects.all()
        serializer = RoleModulePermissionSerializer(qs, many=True)
        return Response(
            {"message": "Retrieved successfully", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To POST Role Module Permissions",
        description="API to create permissions given to roles based on modules.",
        summary="SS-RoleModulePermissions-02",
        request=RoleModulePermissionSerializer,
        responses=RoleModulePermissionSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = RoleModulePermissionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Created successfully", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )


class RoleModulePermissionDetailView(APIView):
    def get_queryset(self):
        qs = RoleModulePermission.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(
            self.get_queryset(),
            role=self.kwargs.get("role_id"),
            module=self.kwargs.get("module_id"),
        )
        return object

    @extend_schema(
        operation_id="API To GET Individual Role Module Permissions.",
        description="API to retrieve permissions given to a role for a particular module.",
        summary="SS-RoleModulePermissions-03",
        request=RoleModulePermissionSerializer,
        responses=RoleModulePermissionSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = RoleModulePermissionSerializer(self.get_object())
        return Response(
            {
                "message": "RoleModulePermission detail retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To PATCH Individual Role Module Permissions.",
        description="API to update permissions given to a role for a particular module",
        summary="SS-RoleModulePermissions-04",
        request=RoleModulePermissionSerializer,
        responses=RoleModulePermissionSerializer,
    )
    def patch(self, request, *args, **kwargs):
        serializer = RoleModulePermissionSerializer(
            data=request.data, instance=self.get_object(), partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "RoleModulePermissions detail updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE Individual RoleModulePermissions",
        description="API to delete role module permissions.",
        summary="SS-RoleModulePermissions-05",
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.delete()
        return Response(
            {"message": "RoleModulePermissions deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class DeletePermissionsView(APIView):
    def get_queryset(self):
        qs = RoleModulePermission.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    def patch(self, request, *args, **kwargs):
        instance = self.get_object()
        permission = self.kwargs.get("permission")
        existing_permissions = instance.permissions
        if permission in existing_permissions:
            existing_permissions.remove(permission)
            instance.save()
        else:
            return Response(
                {"message": "Permission does not exists.", "data": []},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return Response(
            {"message": "Permission deleted.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class ModuleDetailView(APIView):
    def get_queryset(self):
        qs = Module.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET Individual Module Detail.",
        description="API to retrieve module detail according to the id provided in the url",
        summary="SS-Module-03",
        request=ModuleSerializer,
        responses=ModuleSerializer,
    )
    def get(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = ModuleSerializer(instance)
        return Response(
            {
                "message": "Module detail retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ModulePermissionByRoleView(APIView):
    def get_queryset(self):
        qs = RoleModulePermission.objects.all()
        return qs

    def get_object(self, role):
        object = get_or_not_found(self.get_queryset(), role=role)
        return object

    @extend_schema(
        operation_id="API To GET Role Module Permissions by role.",
        description="API to retrieve RoleModulePermissions according to the role code provided in the url",
        summary="",
        request=RoleModulePermissionSerializer,
        responses=RoleModulePermissionSerializer,
    )
    def get(self, request, *args, **kwargs):
        role_code = self.kwargs.get("role")
        role_module_permissions = RoleModulePermission.objects.filter(
            role__code=role_code
        ).order_by("id")
        serializer = RoleModulePermissionSerializer(role_module_permissions, many=True)
        return Response(
            {
                "message": "Module permissions by role retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class RemainingModuleByRoleView(APIView):
    def get_queryset(self):
        qs = Role.objects.all()
        return qs

    def get_object(self, role_code):
        object = get_or_not_found(self.get_queryset(), code=role_code)
        return object

    @extend_schema(
        operation_id="API To GET Modules which has not been given to the role.",
        description="API to retrieve Modules which has not been given to the role provided in the url",
        summary="",
        request=ModuleSerializer,
        responses=ModuleSerializer,
    )
    def get(self, request, *args, **kwargs):
        role_code = self.kwargs.get("role")
        role = self.get_object(role_code)

        remaining_module_permissions = RoleModulePermission.objects.filter(
            role=role
        ).values_list("module", flat=True)
        qs = Module.objects.exclude(id__in=remaining_module_permissions).order_by("id")
        serializer = ModuleSerializer(qs, many=True)
        return Response(
            {
                "message": "Modules not given to the role retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class InternalUserView(APIView):
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="API To POST User with role as admin",
        description="API to create users with role admin",
        summary="",
        request=InternalUserSerializer,
        responses=InternalUserSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = InternalUserSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "User created successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To GET Users created by admin",
        description="API to get users created by admin",
        summary="",
        request=InternalUserSerializer,
        responses=InternalUserSerializer,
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
                description="Search term to filter internal users",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        search_term = request.GET.get("search", None)
        user_qs = User.objects.filter(role__workspace=WorkSpaceChoices.ADMIN).order_by(
            "id"
        )
        if search_term:
            user_qs = user_qs.filter(
                Q(role__name__icontains=search_term)
                | Q(role__code__icontains=search_term)
                | Q(email__icontains=search_term)
            )
        paginator = self.pagination_class()
        page = paginator.paginate_queryset(user_qs, request)
        if page is not None:
            serializer = InternalUserSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data
            return Response(
                {"message": "Users retrived successfully.", "data": paginated_data},
                status=status.HTTP_200_OK,
            )
        serializer = InternalUserSerializer(user_qs, many=True)
        return Response(
            {"message": "Users retrived successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )


class ListUserByRoleView(CheckModulePermissionMixin, ListAPIView):
    permission_classes = []
    serializer_class = ClaimRequestSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_class = UserFilterSet

    def get_queryset(self):
        entity_type = self.kwargs.get("entity_type")
        qs = ClaimRequest.objects.filter(
            status=ClaimRequestStatus.APPROVED, entity_type=entity_type
        ).order_by("id")
        return qs

    @extend_schema(
        operation_id="API To GET List of users (college/school) according to their role",
        description="""
        This API is to retrieve the list of users (college/school) according to their role.
        """,
        request=ClaimRequestSerializer,
        parameters=[
            OpenApiParameter(
                name="search",
                description="search field to filter users.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def list(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "user_management"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        response = super().list(request, *args, **kwargs)

        return Response(
            {"message": "Users retrieved successfully.", "data": response.data}
        )


class InternalUserDetailView(APIView):
    def get_queryset(self):
        qs = User.objects.filter(role__workspace=WorkSpaceChoices.ADMIN)
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET individual internal users",
        description="""
        This API is to retrieve internal user by the id provided in the url.
        """,
        summary="",
        request=InternalUserSerializer,
        responses=InternalUserSerializer,
    )
    def get(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = InternalUserSerializer(instance)
        return Response(
            {"message": "User detail retrieved successfully.", "data": serializer.data}
        )

    @extend_schema(
        operation_id="API To PATCH individual internal users",
        description="""
        This API is to update internal user by the id provided in the url.
        """,
        summary="",
        request=InternalUserSerializer,
        responses=InternalUserSerializer,
    )
    def patch(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = InternalUserSerializer(
            instance=instance, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "User detail updated successfully.", "data": serializer.data}
        )

    @extend_schema(
        operation_id="API To DELETE individual internal users",
        description="""
        This API is to delete internal user by the id provided in the url.
        """,
        summary="",
        request=InternalUserSerializer,
        responses=InternalUserSerializer,
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.delete()
        return Response({"message": "User detail updated successfully.", "data": []})


class AdminWorkspaceRoleView(APIView):
    @extend_schema(
        operation_id="API To GET roles with admin workspace",
        description="""
        This API is to retrieve all roles with admin workspace.
        """,
        summary="",
        request=RoleSerializer,
        responses=RoleSerializer,
    )
    def get(self, request, *args, **kwargs):
        instance = Role.objects.filter(workspace=WorkSpaceChoices.ADMIN)
        serializer = RoleSerializer(instance=instance, many=True)
        return Response(
            {"message": "Roles retrieved successfully.", "data": serializer.data}
        )


class ResetInternalUserPasswordView(APIView):
    @extend_schema(
        operation_id="API To PATCH internal user's password",
        description="""
        This API changes the internal user's password.
        """,
        summary="",
        request=InternalUserResetPasswordSerializer,
        responses=InternalUserResetPasswordSerializer,
    )
    def patch(self, request, *args, **kwargs):
        users_qs = User.objects.filter(role__workspace=WorkSpaceChoices.ADMIN)
        user = get_or_not_found(users_qs, id=self.kwargs.get("pk"))
        serializer = InternalUserResetPasswordSerializer(
            instance=user, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Password has been reset. Please check your email.", "data": []}
        )

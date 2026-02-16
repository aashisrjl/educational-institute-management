from django.urls import path

from edu_platform.users.api.v1.views import (
    AdminDashboardAPIView,
    AdminWorkspaceRoleView,
    AssignRoleModulePermissionAPIView,
    DeletePermissionsView,
    InitAPIView,
    InternalUserDetailView,
    InternalUserView,
    ListUserByRoleView,
    ModuleAvailablePermissionView,
    ModuleDetailView,
    ModulePermissionByRoleView,
    PasswordChangeView,
    ReCaptchaView,
    RefreshTokenView,
    RemainingModuleByRoleView,
    RequestResetPasswordView,
    ResendOTPView,
    ResetInternalUserPasswordView,
    ResetPasswordView,
    RoleCreateListView,
    RoleDetailView,
    RoleModulePermissionCreateListView,
    RoleModulePermissionDetailAPIView,
    RoleModulePermissionDetailView,
    SendMailVerificationView,
    UserLoginView,
    VerifyEmailOTP,
    VerifyEmailView,
)

app_name = "users"

urlpatterns = [
    path("login/", UserLoginView.as_view(), name="login"),
    path("init-api/", InitAPIView.as_view(), name="init-api"),
    path("token/refresh/", RefreshTokenView.as_view(), name="token_refresh"),
    path("password-change/", PasswordChangeView.as_view(), name="password-change"),
    path(
        "send-verification-mail/",
        SendMailVerificationView.as_view(),
        name="send-verification-mail",
    ),
    path("activate/<uidb64>/<token>/", VerifyEmailView.as_view(), name="activation"),
    path(
        "request-reset-password/",
        RequestResetPasswordView.as_view(),
        name="request-password-reset",
    ),
    path("verify-otp/", VerifyEmailOTP.as_view(), name="verify-otp"),
    path(
        "reset-password/",
        ResetPasswordView.as_view(),
        name="reset-password",
    ),
    path("resend-otp/", ResendOTPView.as_view(), name="resend-otp"),
    path("recaptcha/", ReCaptchaView.as_view(), name="recaptcha"),
    path(
        "assign-permission/",
        AssignRoleModulePermissionAPIView.as_view(),
        name="assign_permission",
    ),
    path(
        "role/<int:role_id>/module/<int:module_id>/permissions/",
        RoleModulePermissionDetailAPIView.as_view(),
        name="role_module_permissions",
    ),
    path("admin-dashboard/", AdminDashboardAPIView.as_view(), name="admin_dashboard"),
    path(
        "module-permissions/",
        ModuleAvailablePermissionView.as_view(),
        name="module_permissions",
    ),
    path("roles/", RoleCreateListView.as_view(), name="roles"),
    path("role-detail/<int:pk>/", RoleDetailView.as_view(), name="role-detail"),
    path(
        "role-module-permissions/",
        RoleModulePermissionCreateListView.as_view(),
        name="role-module-permissions",
    ),
    path(
        "role-module-permissions-detail/<int:role_id>/<int:module_id>/",
        RoleModulePermissionDetailView.as_view(),
        name="role-module-permissions-detail",
    ),
    path(
        "delete-permissions/<int:pk>/<str:permission>/",
        DeletePermissionsView.as_view(),
        name="delete-permissions",
    ),
    path(
        "module-detail/<int:pk>/",
        ModuleDetailView.as_view(),
        name="module-detail",
    ),
    path(
        "module-permission-by-role/<str:role>/",
        ModulePermissionByRoleView.as_view(),
        name="module-permission-by-role",
    ),
    path(
        "modules-without-permissions/<str:role>/",
        RemainingModuleByRoleView.as_view(),
        name="modules-without-permissions",
    ),
    path(
        "internal-user/",
        InternalUserView.as_view(),
        name="internal-user",
    ),
    path(
        "list-user-by-role/<str:entity_type>/",
        ListUserByRoleView.as_view(),
        name="list-user-by-role",
    ),
    path(
        "internal-user-detail/<int:pk>/",
        InternalUserDetailView.as_view(),
        name="internal-user-detail",
    ),
    path(
        "admin-workspace-role/",
        AdminWorkspaceRoleView.as_view(),
        name="admin-workspace-role",
    ),
    path(
        "reset-internal-user-password/<int:pk>/",
        ResetInternalUserPasswordView.as_view(),
        name="reset-internal-user-password",
    ),
]

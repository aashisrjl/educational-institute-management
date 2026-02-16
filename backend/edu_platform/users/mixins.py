from rest_framework import status
from rest_framework.response import Response

from .models import Module, RoleModulePermission, User


class CheckModulePermissionMixin:
    def has_permission(self, request, module_code, required_permissions):
        # Get the current user
        user = request.user

        try:
            # Fetch the user's profile to get their role
            profile = User.objects.get(id=user.id)

            # Fetch the module using the provided module_code
            module = Module.objects.get(code=module_code)
        except User.DoesNotExist:
            return [], Response(
                {"error": "User profile not found"}, status=status.HTTP_404_NOT_FOUND
            )
        except Module.DoesNotExist:
            return [], Response(
                {"error": "Module not found"}, status=status.HTTP_404_NOT_FOUND
            )

        try:
            # Fetch role-module permissions for the user's role in the specified module
            role_module_permission = RoleModulePermission.objects.get(
                role=profile.role, module=module
            )
        except RoleModulePermission.DoesNotExist:
            return [], Response(
                {"error": "No permissions found for this role and module"},
                status=status.HTTP_404_NOT_FOUND,
            )

        # Get the list of permissions the user has for the module
        user_permissions = role_module_permission.permissions

        # Determine which of the required permissions are granted to the user
        granted_permissions = [
            permission
            for permission in required_permissions
            if permission in user_permissions
        ]

        if not granted_permissions:
            response = Response(
                {"message": "You do not have the required permission.", "data": []},
                status=status.HTTP_403_FORBIDDEN,
            )
            return granted_permissions, response

        return granted_permissions, None

    def has_any_permission(self, request, module_code, required_permissions):
        """
        A utility method to check if the user has any of the required permissions.
        This can be useful if you want to grant access if the user has at least one permission.
        """
        granted_permissions, error_response = self.has_permission(
            request, module_code, required_permissions
        )

        if error_response is not None:
            return False, error_response

        if not granted_permissions:
            return False, Response(
                {"error": "Permission denied"}, status=status.HTTP_403_FORBIDDEN
            )

        return True, None

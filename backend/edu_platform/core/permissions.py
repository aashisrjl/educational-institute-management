from rest_framework.permissions import BasePermission

from edu_platform.users.model_choices import UserTypes, WorkSpaceChoices


class IsStudent(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated:
            return bool(request.user.type == UserTypes.STUDENT)
        return False


class IsCollege(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated:
            return bool(request.user.type == UserTypes.COLLEGE)
        return False


class IsUniversity(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated:
            return bool(request.user.type == UserTypes.UNIVERSITY)
        return False


class IsSchool(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated:
            return bool(request.user.type == UserTypes.SCHOOL)
        return False


class AdminOnly(BasePermission):
    def has_permission(self, request, view):
        if request.user.is_authenticated:
            return bool(request.user.type == UserTypes.ADMIN)
        return False

    def has_object_permission(self, request, view, obj):
        if request.user.is_authenticated:
            return bool(request.user.type == UserTypes.ADMIN)
        return False


class IsOwnerOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        if request.user.is_authenticated:
            return bool(request.user == obj.created_by)
        return False


class IsStudentOrCollegeOrAdmin(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if user.is_authenticated:
            return bool(
                user.type in [UserTypes.STUDENT, UserTypes.COLLEGE, UserTypes.ADMIN]
            )
        return False

    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_authenticated:
            return bool(user.type == UserTypes.ADMIN)
        return False


class IsAdminOrCollege(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if user.is_authenticated:
            return bool(user.type in [UserTypes.COLLEGE, UserTypes.ADMIN])
        return False

    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_authenticated:
            return bool(user.type == UserTypes.ADMIN)
        return False


class IsAdminOrStudent(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if user.is_authenticated:
            return bool(user.type in [UserTypes.STUDENT, UserTypes.ADMIN])
        return False

    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_authenticated:
            return bool(user.type == UserTypes.ADMIN)
        return False


class IsStudentOrCollege(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if user.is_authenticated:
            return bool(user.type in [UserTypes.STUDENT, UserTypes.COLLEGE])
        return False


class IsAdminOrSchool(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if user.is_authenticated:
            return bool(user.type in [UserTypes.SCHOOL, UserTypes.ADMIN])
        return False

    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_authenticated:
            return bool(user.type == UserTypes.ADMIN)
        return False


class IsSchoolOrCollegeOrAdmin(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        if user.is_authenticated:
            return bool(
                user.type
                in [
                    UserTypes.SCHOOL,
                    UserTypes.COLLEGE,
                    UserTypes.ADMIN,
                ]
            )
        return False

    def has_object_permission(self, request, view, obj):
        user = request.user
        if user.is_authenticated:
            return bool(user.type == UserTypes.ADMIN)
        return False


class IsOwnerOrAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated)

    def has_object_permission(self, request, view, obj):
        if request.user.is_authenticated:
            return bool(
                request.user == obj.created_by
                or request.user.role.workspace == WorkSpaceChoices.SUPER_ADMIN
            )
        return False

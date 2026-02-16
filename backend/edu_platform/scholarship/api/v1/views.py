from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import get_or_not_found
from edu_platform.scholarship.api.v1.serializers import (
    ScholarshipRequestApprovalSerializer,
    ScholarshipRequestSerializer,
    ScholarshipSerializer,
)
from edu_platform.scholarship.models import Scholarship, ScholarshipRequest
from edu_platform.users.mixins import CheckModulePermissionMixin


class ScholarshipsByEntityView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API to list all the Scholarship as per the entity id and type provided in the url",
        description="This API allows to view all scholarships as per the entity id and type provided in the url",
        request=ScholarshipSerializer,
        summary="EP-Scholarship-01",
    )
    def get(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        user = request.user

        if user.is_authenticated and user.role.code == "student":
            scholarships = Scholarship.objects.filter(
                entity_id=entity_id, entity_type=entity_type, is_active=True
            )
        else:
            scholarships = Scholarship.objects.filter(
                entity_id=entity_id,
                entity_type=entity_type,
            )

        if scholarships.exists():
            serializer = ScholarshipSerializer(
                scholarships, many=True, context={"user": user}
            )

            return Response(
                {
                    "message": "Scholarships successfully retrived as per specified entity.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        else:
            return Response(
                {"message": "No scholarships found for this entity.", "data": []},
                status=status.HTTP_200_OK,
            )

    @extend_schema(
        operation_id="API To add Scholarship",
        description="""
        This API is to add a scholarship.
        """,
        summary="EP-Scholarship-02",
        request=ScholarshipSerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["update"]

        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)

        if entity_type == "college" or entity_type == "school":
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ScholarshipSerializer(
            data=request.data,
            context={
                "entity_id": entity_id,
                "entity_type": entity_type,
                "user": request.user,
            },
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Scholarship successfully created.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(
                {
                    "message": "Couldn't create scholarship",
                    "data": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )


class ScholarshipCreateView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To add Scholarship",
        description="""
        This API is to add a scholarship.
        """,
        summary="EP-Scholarship-02",
        request=ScholarshipSerializer,
    )
    def post(self, request):
        serializer = ScholarshipSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Scholarship successfully created.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(
                {
                    "message": "Couldn't create scholarship",
                    "data": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )


class ScholarshipDetailView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    def get_queryset(self):
        qs = Scholarship.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific Scholarship",
        description="""
        This API is to get the specific Scholarship based on id provided on the url.
        """,
        request=ScholarshipSerializer,
        summary="EP-Scholarship-03",
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["update"]

        instance = self.get_object()
        entity_type = instance.entity_type
        if entity_type == "college" or entity_type == "school":
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ScholarshipSerializer(
            instance=instance, context={"user": request.user}
        )
        return Response(
            {
                "message": "Scholarship successfully retrieved.",
                "data": serializer.data,
                "user": request.user.email,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE Scholarship Details",
        description="""
        This API is to update the details of a particular Scholarship based on id provided on the url.
        """,
        request=ScholarshipSerializer,
        summary="EP-Scholarship-04",
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]

        instance = self.get_object()
        entity_type = instance.entity_type
        if entity_type == "college" or entity_type == "school":
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ScholarshipSerializer(
            instance=instance,
            data=request.data,
            partial=True,
            context={"method": request.method, "user": request.user},
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "Scholarship updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Remove Particular Scholarship",
        description="""
        This API is to delete the specific Scholarship based on id provided on the url.""",
        request=ScholarshipSerializer,
        summary="EP-Scholarship-05",
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type

        if entity_type == "college" or entity_type == "school":
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        instance.delete()
        return Response(
            {
                "message": "Scholarship deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ScholarshipRequestStudentListCreateView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    """Allows listing and creating a scholarship request by students."""

    @extend_schema(
        operation_id="API to list all requested Scholarships of authenticated student",
        description="This API gives the list of scholarships applied by a student",
        request=ScholarshipRequestSerializer,
        summary="EP-ScholarshipRequest-01",
    )
    def get(self, request):
        scholarships = ScholarshipRequest.objects.select_related("user").filter(
            user=self.request.user
        )
        serializer = ScholarshipRequestSerializer(
            scholarships, many=True, context={"user": request.user}
        )

        return Response(
            {
                "message": "Requested scholarships retrived successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Post Scholarship Request",
        description="""
        This API is to apply for a scholarship by a student
        """,
        request=ScholarshipRequestSerializer,
        summary="EP-ScholarshipRequest-02",
    )
    def post(self, request, *args, **kwargs):
        serializer = ScholarshipRequestSerializer(
            data=request.data, context={"user": request.user}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Scholarship Request successfully created.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        else:
            raise ValidationError(serializer.errors, status.HTTP_400_BAD_REQUEST)


class ScholarshipRequestDeleteView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API to Cancel Scholarship Request",
        description="This API allows a student to cancel their scholarship request if the status is pending",
        summary="EP-ScholarshipRequest-05",
    )
    def delete(self, request, pk):
        required_permissions = ["read"]
        scholarship_request_qs = ScholarshipRequest.objects.all()
        scholarship_request = get_or_not_found(scholarship_request_qs, pk=pk)
        entity_type = scholarship_request.scholarship.entity_type
        if entity_type == "college":
            module_code = "scholarship_request_college"
        elif entity_type == "school":
            module_code = "scholarship_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        if scholarship_request.status != "pending":
            raise ValidationError(
                {"errors": "You can only cancel requests that are pending."}
            )
        scholarship_request.delete()

        return Response(
            {"message": "Scholarship Request successfully cancelled.", "data": []},
            status=status.HTTP_200_OK,
        )


class ScholarshipRequestByEntityAdminView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API to list all Scholarship Requests of an institute",
        description="This API allows admin to view all scholarships requests for their institute",
        summary="EP-ScholarshipRequest-SchoolCollegeAdmin-01",
    )
    def get(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        required_permissions = ["read"]
        if entity_type == "college":
            module_code = "scholarship_request_college"
        elif entity_type == "school":
            module_code = "scholarship_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        scholarships = ScholarshipRequest.objects.filter(
            scholarship__entity_id=entity_id,
            scholarship__entity_type=entity_type,
        )
        serializer = ScholarshipRequestSerializer(scholarships, many=True)

        return Response(
            {
                "message": "Scholarship Requests retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ScholarshipRequestDetailView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    def get_queryset(self):
        qs = ScholarshipRequest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET a Specific Scholarship Request",
        description="""
        This API is to get the specific Scholarship Request based on id provided on the url.
        """,
        request=ScholarshipRequestSerializer,
        summary="EP-ScholarshipRequest-03",
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        instance = self.get_object()
        entity_type = instance.scholarship.entity_type
        if entity_type == "college":
            module_code = "scholarship_request_college"
        elif entity_type == "school":
            module_code = "scholarship_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ScholarshipRequestSerializer(self.get_object())
        return Response(
            {
                "message": "Scholarship Request detail successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE a Specific Scholarship Request",
        description="""
        This API is to delete the specific Scholarship Request based on id provided on the url.
        """,
        request=ScholarshipRequestSerializer,
        summary="EP-ScholarshipRequest-05",
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["delete"]
        instance = self.get_object()
        entity_type = instance.scholarship.entity_type
        if entity_type == "college":
            module_code = "scholarship_request_college"
        elif entity_type == "school":
            module_code = "scholarship_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        instance = self.get_object()
        instance.delete()
        return Response(
            {
                "message": "Scholarship Request deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class ScholarshipRequestApprovalView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    def get_queryset(self):
        qs = ScholarshipRequest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To approve a Specific Scholarship Request",
        description="""
        This API is to approve an Scholarship request based on the id provided on the url.
        """,
        request=ScholarshipRequestApprovalSerializer,
        summary="EP-ScholarshipRequest-04",
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["read"]
        instance = self.get_object()
        entity_type = instance.scholarship.entity_type
        if entity_type == "college":
            module_code = "scholarship_request_college"
        elif entity_type == "school":
            module_code = "scholarship_request_school"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ScholarshipRequestApprovalSerializer(
            instance=instance, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "Scholarship Request approval updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

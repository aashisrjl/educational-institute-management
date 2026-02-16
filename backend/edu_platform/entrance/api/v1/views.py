from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import status
from rest_framework.filters import SearchFilter
from rest_framework.generics import GenericAPIView
from rest_framework.mixins import ListModelMixin
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.utils import get_or_not_found
from edu_platform.entrance.api.v1.filters import AdmissionTestFilterSet
from edu_platform.entrance.api.v1.serializers import (
    AdmissionTestSerializer,
    UniversityAdminSerializer,
    UniversitySerializer,
)
from edu_platform.entrance.models import AdmissionTest, University
from edu_platform.users.mixins import CheckModulePermissionMixin


class AdmissionTestCreateView(ListModelMixin, GenericAPIView):
    serializer_class = AdmissionTestSerializer
    queryset = AdmissionTest.objects.all().order_by("-id")
    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_class = AdmissionTestFilterSet
    search_fields = ["name", "code"]

    @extend_schema(
        operation_id="API To GET a List of AdmissionTest.",
        description="""
        This API is to retrieve the list of all AdmissionTest offered by different universities.
        """,
        request=AdmissionTestSerializer,
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter the admission tests",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of the admission test",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="code",
                description="Code of the admission test",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())

        paginator = self.pagination_class()
        page = paginator.paginate_queryset(queryset, request, view=self)

        if page is not None:
            serializer = self.get_serializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data

            response_data = {
                "message": "AdmissionTest successfully retrieved.",
                "data": paginated_data,
            }
            return Response(response_data, status=status.HTTP_200_OK)
        serializer = self.get_serializer(queryset, many=True)
        return Response(
            {
                "message": "AdmissionTest successfully retrieved.",
                "data": serializer.data,
            }
        )

    @extend_schema(
        operation_id="API To POST AdmissionTest.",
        description="""
        This API is to create AdmissionTest under different universities.
        """,
        request=AdmissionTestSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "AdmissionTest created successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )


class AdmissionTestDetailView(CheckModulePermissionMixin, GenericAPIView):
    serializer_class = AdmissionTestSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = AdmissionTest.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        self.check_object_permissions(self.request, object)
        return object

    @extend_schema(
        operation_id="API To GET a Specific AdmissionTest",
        description="""
        This API is to get the specific AdmissionTest based on id provided on the url.
        """,
        request=AdmissionTestSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        instance = self.get_object()
        is_lms = instance.is_lms
        if is_lms:
            module_code = "lms"
        else:
            module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.get_serializer(instance=instance)
        return Response(
            {
                "message": "AdmissionTest successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To UPDATE AdmissionTest Details",
        description="""
        This API is to update the details of a particular AdmissionTest based on id provided on the url.
        """,
        request=AdmissionTestSerializer,
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["read"]
        instance = self.get_object()
        is_lms = instance.is_lms
        if is_lms:
            module_code = "lms"
        else:
            module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = self.get_serializer(
            instance=instance, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        return Response(
            {
                "message": "AdmissionTest updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Remove Particular AdmissionTest",
        description="""
        This API is to delete the specific AdmissionTest based on id provided on the url.""",
        request=AdmissionTestSerializer,
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        is_lms = instance.is_lms
        if is_lms:
            module_code = "lms"
        else:
            module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        instance.delete()
        return Response(
            {
                "message": "AdmissionTest deleted from record successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class UniversityAdminListAPIView(CheckModulePermissionMixin, APIView):
    pagination_class = CustomPageNumberPagination
    permission_classes = []

    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        universities = University.objects.all()
        page = self.paginate_queryset(universities)  # Ensure this is called
        if page is not None:
            serializer = UniversityAdminSerializer(page, many=True)
            return self.get_paginated_response(serializer.data)
        else:
            # If no page, return an appropriate non-paginated response or error
            return Response(
                {"message": "No content or pagination error."},
                status=status.HTTP_404_NOT_FOUND,
            )

    def paginate_queryset(self, queryset):
        """
        Paginate the queryset, if appropriate.
        """
        if not self.pagination_class:
            return None
        paginator = self.pagination_class()
        self.paginator = paginator  # Set paginator on the view
        result = paginator.paginate_queryset(queryset, self.request, view=self)
        return result

    def get_paginated_response(self, data):
        """
        Return a paginated style Response object for the given output data.
        """
        assert (
            self.paginator is not None
        ), "Paginator not set. Ensure you called 'paginate_queryset'."
        return self.paginator.get_paginated_response(data)


class UniversityListAPIView(CheckModulePermissionMixin, APIView):
    pagination_class = CustomPageNumberPagination
    permission_classes = []  # Add appropriate permissions

    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "cms"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        user = request.user
        if hasattr(user, "student_profile") and hasattr(
            user.student_profile, "education_level"
        ):
            user_education_level = user.student_profile.education_level
            universities = University.objects.all()
            page = self.paginate_queryset(universities)
            if page is not None:
                serializer = UniversitySerializer(
                    page,
                    many=True,
                    context={
                        "request": request,
                        "user_education_level": user_education_level,
                    },
                )
                return self.get_paginated_response(serializer.data)
            else:
                return Response(
                    {"message": "No content or pagination error."},
                    status=status.HTTP_404_NOT_FOUND,
                )
        else:
            return Response(
                {"message": "User education level not found."},
                status=status.HTTP_400_BAD_REQUEST,
            )

    def paginate_queryset(self, queryset):
        """
        Paginate the queryset, if appropriate.
        """
        if not self.pagination_class:
            return None
        paginator = self.pagination_class()
        self.paginator = paginator  # Set paginator on the view
        result = paginator.paginate_queryset(queryset, self.request, view=self)
        return result

    def get_paginated_response(self, data):
        """
        Return a paginated style Response object for the given output data.
        """
        assert (
            self.paginator is not None
        ), "Paginator not set. Ensure you called 'paginate_queryset'."
        return self.paginator.get_paginated_response(data)


class AdmissionTestByUniversityView(CheckModulePermissionMixin, APIView):
    pagination_class = CustomPageNumberPagination
    permission_classes = []

    @extend_schema(
        operation_id="API To GET Admission Test filtered according to the university",
        description="""
        This API is to retrives admission tests filtered by the university slug provided in
        the url.
        """,
        request=AdmissionTestSerializer,
        responses=AdmissionTestSerializer,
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
        ],
    )
    def get(self, request, pk, *args, **kwargs):
        required_permissions = ["read"]
        module_code = "admission_test"

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        paginator = self.pagination_class()
        admission_test_qs = AdmissionTest.objects.filter(university=pk)
        page = paginator.paginate_queryset(admission_test_qs, request)
        if page is not None:
            serializer = AdmissionTestSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "Admission tests retrieved successfully.",
                    "data": paginated_response.data,
                }
            )
        serializer = AdmissionTestSerializer(admission_test_qs, many=True)
        return Response(
            {
                "message": "Admission tests retrieved successfully.",
                "data": serializer.data,
            }
        )

from django.db.models import Q
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.permissions import AdminOnly
from edu_platform.core.utils import check_object, get_or_not_found
from edu_platform.course.api.v1.filters import CourseFilter
from edu_platform.course.api.v1.serializers import CourseSerializer
from edu_platform.course.models import Course
from edu_platform.entrance.api.v1.filters import AdmissionTestFilterSet
from edu_platform.entrance.api.v1.serializers import AdmissionTestSerializer
from edu_platform.entrance.models import AdmissionTest
from edu_platform.lms.api.filters import ArtifactFilter, LiveClassFilter, NoteFilter
from edu_platform.lms.api.v1.serializers import (
    ArtifactSerializer,
    ClassScheduleSerializer,
    ExamPatternSerializer,
    LiveClassesSerializer,
    LMSHomePageSerializer,
    MaterialSerializer,
    NoteSerializer,
    SectionTopicsSerializer,
)
from edu_platform.lms.model_choices import ArtifactChoices
from edu_platform.lms.models import (
    Artifacts,
    ClassSchedule,
    ExamPattern,
    LiveClasses,
    Note,
    SectionTopics,
)
from edu_platform.lms.utils import unquote_query_params_data, validate_entities
from edu_platform.users.mixins import CheckModulePermissionMixin


class MaterailsView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API for getting course materials",
        description="""
            API for getting course materials
        """,
        summary="EP-LMS-01",
    )
    def get(self, request, *args, **kwargs):
        entity_id = self.kwargs.get("entity_id")
        entity_type = self.kwargs.get("entity_type")
        serializer = MaterialSerializer(
            request.data, context={"entity_id": entity_id, "entity_type": entity_type}
        )
        return Response(
            {
                "message": "Course materials retireved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class LMSHomePageSearchView(APIView):
    permission_classes = []
    filter_backends = [DjangoFilterBackend]

    @extend_schema(
        operation_id="API to get a list of data as per entity type on landing page",
        description="""
        This API retrives the list of data as per entity type that is provided in the url.
        """,
        summary="EP-HomepageSearch-01",
        parameters=[
            OpenApiParameter(
                name="name",
                description="Name of the entity",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, entity_type):
        if entity_type == "course":
            queryset = Course.objects.filter(is_lms=True).all()
            filtered_data = CourseFilter(request.GET, queryset)
            serializer = CourseSerializer(filtered_data.qs, many=True)
            return Response(
                {
                    "message": "Course retrieved successfully.",
                    "data": serializer.data,
                }
            )

        elif entity_type == "admissiontest":
            queryset = AdmissionTest.objects.filter(is_lms=True).all()
            filtered_data = AdmissionTestFilterSet(request.GET, queryset)
            serializer = AdmissionTestSerializer(filtered_data.qs, many=True)
            return Response(
                {
                    "message": "Admission Test retrieved successfully.",
                    "data": serializer.data,
                }
            )
        else:
            return Response(
                {"message": "Invalid entity type"}, status=status.HTTP_400_BAD_REQUEST
            )


class LMSHomePageView(APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API for getting homge page of LMS",
        description="""
            API for getting LMS home page details
        """,
        summary="EP-Homepage-01",
    )
    def get(self, request, *args, **kwargs):
        serializer = LMSHomePageSerializer(request.data)
        return Response(
            {
                "message": "LMS home page data retireved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ArtifactListAPIView(CheckModulePermissionMixin, APIView):
    """
    List all artifacts of a specific type, or create a new artifact.
    """

    permission_classes = []
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="API for listing artifacts",
        description="Retrieve a list of artifacts filtered by type.",
        summary="EP-Artifacts-01",
        responses={200: ArtifactSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="type",
                description="type may be video audio and others",
                required=True,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="entity_id",
                description="All id in entity id",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="is_student",
                description="Check if the user or guest is student/guest",
                required=False,
                type=OpenApiTypes.BOOL,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="title",
                description="title of Artifact",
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
    def get(self, request, entity_type):
        entity_ids = request.GET.get("entity_id")
        is_student = request.GET.get("is_student")
        if entity_ids:
            if entity_type == "admissiontest":
                entity_ids = unquote_query_params_data(entity_ids)
            else:
                entity_ids = str(get_entity_from_slug(entity_type, entity_ids)).split()
        else:
            entity_ids = []

        valid_entities = list(validate_entities(entity_type, entity_ids))
        type = request.query_params.get("type")
        if is_student == "true":
            artifacts = Artifacts.objects.filter(
                (Q(entity_id__in=valid_entities) if valid_entities else Q())
                & Q(entity_type=entity_type)
                & Q(type=type, is_active=True)
            )
        else:
            artifacts = Artifacts.objects.filter(
                (Q(entity_id__in=valid_entities) if valid_entities else Q())
                & Q(entity_type=entity_type)
                & Q(type=type)
            )

        filtered_data = ArtifactFilter(request.GET, queryset=artifacts)

        paginator = self.pagination_class()
        page = paginator.paginate_queryset(filtered_data.qs, request, view=self)

        if page is not None:
            serializer = ArtifactSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data
            return Response(
                {
                    "message": "Artifacts retrieved successfully.",
                    "data": paginated_data,
                },
                status=status.HTTP_200_OK,
            )


class ArtifactDetailAPIView(CheckModulePermissionMixin, APIView):
    """
    Retrieve, update, or delete a specific artifact.
    """

    permission_classes = []

    def get_queryset(self):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        return Artifacts.objects.filter(entity_id=entity_id, entity_type=entity_type)

    def get_object(self):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        attrs = {
            "entity_type": entity_type,
            "entity_id": entity_id,
        }
        check_object(attrs)
        return get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="EP-Artifacts-03",
        description="Retrieve a specific artifact by its ID.",
        summary="API for retrieving an artifact",
        responses={200: ArtifactSerializer},
    )
    def get(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["read"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        artifact = self.get_object()
        serializer = ArtifactSerializer(artifact)
        return Response(
            {"message": "Artifact retrieved successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="EP-Artifacts-04",
        description="Partially update a specific artifact by its ID.",
        summary="API for updating an artifact",
        request=ArtifactSerializer,
        responses={200: ArtifactSerializer},
    )
    def patch(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        artifact = self.get_object()
        serializer = ArtifactSerializer(
            artifact, data=request.data, context={"request": request}, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Artifact updated successfully.", "data": serializer.data},
                status=status.HTTP_200_OK,
            )
        return Response(
            {"message": "Error while updating artifact.", "errors": serializer.errors},
            status=status.HTTP_400_BAD_REQUEST,
        )

    @extend_schema(
        operation_id="EP-Artifacts-05",
        description="Delete a specific artifact by its ID.",
        summary="API for deleting an artifact",
        responses={204: None},
    )
    def delete(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        artifact = self.get_object()
        artifact.delete()
        return Response(
            {"message": "Artifact deleted successfully."},
            status=status.HTTP_204_NO_CONTENT,
        )


class NoteListAPIView(CheckModulePermissionMixin, APIView):
    """
    List all notes or create a new note.
    """

    permission_classes = []
    pagination_class = CustomPageNumberPagination

    def get_queryset(self):
        return Note.objects.all()

    def get_object(self):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        attrs = {
            "entity_type": entity_type,
            "entity_id": entity_id,
        }
        check_object(attrs)
        return get_or_not_found(
            self.get_queryset(), id=self.kwargs.get("pk"), is_active=True
        )

    @extend_schema(
        operation_id="API for listing notes",
        description="Retrieve a list of all notes.",
        summary="EP-Notes-01",
        responses={200: NoteSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="name",
                description="Name of Note",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="entity_id",
                description="All id in entity id",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="is_student",
                description="Check if the user or guest is student/guest",
                required=False,
                type=OpenApiTypes.BOOL,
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
    def get(self, request, entity_type):
        entity_ids = request.GET.get("entity_id")
        is_student = request.GET.get("is_student")
        # entity_ids = unquote_query_params_data(entity_ids)
        if entity_ids:
            if entity_type == "admissiontest":
                entity_ids = unquote_query_params_data(entity_ids)
            else:
                entity_ids = str(get_entity_from_slug(entity_type, entity_ids)).split()
        else:
            entity_ids = []

        valid_entities = list(validate_entities(entity_type, entity_ids))
        if is_student == "false":
            notes = Note.objects.filter(
                (Q(entity_id__in=valid_entities) if valid_entities else Q())
                & Q(entity_type=entity_type)
            )
        else:
            notes = Note.objects.filter(
                (Q(entity_id__in=valid_entities) if valid_entities else Q())
                & Q(entity_type=entity_type)
                & Q(is_active=True)
            )
        filtered_data = NoteFilter(request.GET, queryset=notes).qs

        search_term = request.GET.get("name", None)
        if search_term:
            filtered_data = filtered_data.filter(name__icontains=search_term)

        paginator = self.pagination_class()
        page = paginator.paginate_queryset(filtered_data, request, view=self)

        if page is not None:
            serializer = NoteSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data
            return Response(
                {"message": "Notes retrieved successfully.", "data": paginated_data},
                status=status.HTTP_200_OK,
            )


class NoteCreateAPIView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API for creating a note",
        description="Create a new note.",
        summary="EP-Notes-02",
        request=NoteSerializer,
        responses={201: NoteSerializer},
    )
    def post(self, request, *args, **kwargs):
        entity_type = request.POST.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = NoteSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Note created successfully.", "data": serializer.data},
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {"message": "Error while creating note.", "errors": serializer.errors},
            status=status.HTTP_400_BAD_REQUEST,
        )


class NoteDetailAPIView(CheckModulePermissionMixin, APIView):
    """
    Retrieve, update, or delete a specific note.
    """

    permission_classes = []

    def get_queryset(self):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        return Note.objects.filter(entity_type=entity_type, entity_id=entity_id)

    def get_object(self):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        attrs = {
            "entity_type": entity_type,
            "entity_id": entity_id,
        }
        check_object(attrs)
        return get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API for retrieving a note",
        description="Retrieve a specific note by its ID.",
        summary="EP-Notes-03",
        responses={200: NoteSerializer},
    )
    def get(self, request, entity_type, slug, pk):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["read"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        note = self.get_object()
        serializer = NoteSerializer(note)
        return Response(
            {"message": "Note retrieved successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for updating a note",
        description="Partially update a specific note by its ID.",
        summary="EP-Notes-04",
        request=NoteSerializer,
        responses={200: NoteSerializer},
    )
    def patch(self, request, entity_type, slug, pk):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        note = self.get_object()
        serializer = NoteSerializer(note, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Note updated successfully.", "data": serializer.data},
                status=status.HTTP_200_OK,
            )
        return Response(
            {"message": "Error while updating note.", "errors": serializer.errors},
            status=status.HTTP_400_BAD_REQUEST,
        )

    @extend_schema(
        operation_id="API for deleting a note",
        description="Delete a specific note by its ID.",
        summary="EP-Notes-05",
        responses={204: None},
    )
    def delete(self, request, entity_type, slug, pk):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        note = self.get_object()
        note.delete()
        return Response(
            {"message": "Note deleted successfully."}, status=status.HTTP_204_NO_CONTENT
        )


class ExamPatternListCreateAPIView(CheckModulePermissionMixin, APIView):
    """
    List all exam patterns or create a new exam pattern.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API for listing exam patterns",
        description="Retrieve a list of exam patterns filtered by entity type and entity ID.",
        summary="EP-ExamPatterns-01",
        responses={200: ExamPatternSerializer(many=True)},
    )
    def get(self, request, *args, **kwargs):
        entity_type = kwargs.get("entity_type")
        required_permissions = ["read"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        slug = kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type, slug)

        if not entity_type or not slug:
            return Response(
                {"message": "Both entity_type and entity_id are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        check_object({"entity_type": entity_type, "entity_id": entity_id})

        exam_patterns = ExamPattern.objects.filter(
            entity_type=entity_type, entity_id=entity_id, is_active=True
        )
        serializer = ExamPatternSerializer(exam_patterns, many=True)
        return Response(
            {
                "message": "Exam patterns retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for creating an exam pattern",
        description="Create a new exam pattern.",
        summary="EP-ExamPatterns-02",
        request=ExamPatternSerializer,
        responses={201: ExamPatternSerializer},
    )
    def post(self, request, *args, **kwargs):
        entity_type = kwargs.get("entity_type")
        required_permissions = ["update"]
        module_code = "course_lms"
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        slug = kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type, slug)
        attrs = {"entity_id": entity_id, "entity_type": entity_type}

        if not entity_type or not slug:
            return Response(
                {"message": "Both entity_type and entity_id are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        check_object(attrs)
        request.data.update(attrs)
        serializer = ExamPatternSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Exam pattern created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {
                "message": "Error while creating exam pattern.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


class ExamPatternDetailAPIView(CheckModulePermissionMixin, APIView):
    """
    Retrieve, update, or delete a specific exam pattern.
    """

    permission_classes = []

    def get_queryset(self):
        """
        This method can be customized to add filters or modifications to the queryset.
        """
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        return ExamPattern.objects.filter(entity_id=entity_id, entity_type=entity_type)

    def get_object(self):
        """
        Utilizes the custom 'get_or_not_found' function to retrieve an object or return None.
        """
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        attrs = {
            "entity_type": entity_type,
            "entity_id": entity_id,
        }
        check_object(attrs)
        return get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API for retrieving an exam pattern",
        description="Retrieve a specific exam pattern by its ID.",
        summary="EP-ExamPatterns-03",
        responses={200: ExamPatternSerializer},
    )
    def get(self, request, entity_type, slug, pk):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["read"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_pattern = self.get_object()
        serializer = ExamPatternSerializer(exam_pattern)
        return Response(
            {
                "message": "Exam pattern retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for updating an exam pattern",
        description="Partially update a specific exam pattern by its ID.",
        summary="EP-ExamPatterns-04",
        request=ExamPatternSerializer,
        responses={200: ExamPatternSerializer},
    )
    def patch(self, request, entity_type, slug, pk):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_pattern = self.get_object()
        serializer = ExamPatternSerializer(
            exam_pattern, data=request.data, partial=True
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Exam pattern updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(
            {
                "message": "Error while updating exam pattern.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    @extend_schema(
        operation_id="API for deleting an exam pattern",
        description="Delete a specific exam pattern by its ID.",
        summary="EP-ExamPatterns-05",
        responses={204: None},
    )
    def delete(self, request, entity_type, slug, pk):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        exam_pattern = self.get_object()
        exam_pattern.delete()
        return Response(
            {"message": "Exam pattern deleted successfully."},
            status=status.HTTP_204_NO_CONTENT,
        )


class SectionTopicsListAPIView(CheckModulePermissionMixin, APIView):
    """
    List all section topics for a specific section syllabus.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API for listing section topics",
        description="Retrieve a list of section topics filtered by section syllabus.",
        summary="ST-SectionTopics-01",
        responses={200: SectionTopicsSerializer(many=True)},
    )
    def get(self, request, **kwargs):
        required_permissions = ["read"]
        exam_pattern_id = self.kwargs.get("exam_pattern_id")
        qs = ExamPattern.objects.all()
        exam_pattern = get_or_not_found(qs, id=exam_pattern_id)
        entity_type = exam_pattern.entity_type
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        topics = SectionTopics.objects.filter(
            exam_pattern=kwargs.get("exam_pattern_id"), is_active=True
        )
        serializer = SectionTopicsSerializer(topics, many=True)
        return Response(
            {
                "message": "Section topics retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class SectionTopicsCreateAPIView(CheckModulePermissionMixin, APIView):
    """
    Create a new section topic for a specific section syllabus.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API for creating a section topic",
        description="Create a new section topic under a specific section syllabus.",
        summary="ST-SectionTopics-02",
        request=SectionTopicsSerializer,
        responses={201: SectionTopicsSerializer},
    )
    def post(self, request, **kwargs):
        required_permissions = ["update"]
        exam_pattern_id = request.data.get("exam_pattern")
        qs = ExamPattern.objects.all()
        exam_pattern = get_or_not_found(qs, id=exam_pattern_id)
        entity_type = exam_pattern.entity_type
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = SectionTopicsSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Section topic created successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {
                "message": "Error while creating section topic.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


class SectionTopicsDetailAPIView(CheckModulePermissionMixin, APIView):
    """
    Retrieve, update, or delete a specific section topic.
    """

    permission_classes = []

    def get_queryset(self):
        return SectionTopics.objects.all()

    def get_object(self):
        return get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API for retrieving a section topic",
        description="Retrieve a specific section topic by its ID.",
        summary="ST-SectionTopics-03",
        responses={200: SectionTopicsSerializer},
    )
    def get(self, request, **kwargs):
        required_permissions = ["read"]
        topic = self.get_object()
        entity_type = topic.exam_pattern.entity_type
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = SectionTopicsSerializer(topic)
        return Response(
            {
                "message": "Section topic retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for updating a section topic",
        description="Partially update a specific section topic by its ID.",
        summary="ST-SectionTopics-04",
        request=SectionTopicsSerializer,
        responses={200: SectionTopicsSerializer},
    )
    def patch(self, request, **kwargs):
        required_permissions = ["update"]
        topic = self.get_object()
        entity_type = topic.exam_pattern.entity_type
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = SectionTopicsSerializer(topic, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Section topic updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(
            {
                "message": "Error while updating section topic.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    @extend_schema(
        operation_id="API for deleting a section topic",
        description="Delete a specific section topic by its ID.",
        summary="ST-SectionTopics-05",
        responses={204: None},
    )
    def delete(self, request, **kwargs):
        required_permissions = ["update"]
        topic = self.get_object()
        entity_type = topic.exam_pattern.entity_type
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        topic.delete()
        return Response(
            {"message": "Section topic deleted successfully."},
            status=status.HTTP_204_NO_CONTENT,
        )


class LiveClassListAPIView(CheckModulePermissionMixin, APIView):
    permission_classes = []
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="API for retrieving all live classes",
        description="Retrieve a list of all live classes.",
        summary="EP-LIVECLASS-01",
        responses={200: LiveClassesSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="entity_id",
                description="All id in entity id",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="is_student",
                description="Check if the user or guest is student/guest",
                required=False,
                type=OpenApiTypes.BOOL,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="name",
                description="Name of Artifact",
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
        entity_ids = request.GET.get("entity_id")
        entity_type = self.kwargs.get("entity_type")
        is_student = request.GET.get("is_student")

        if entity_ids:
            if entity_type == "admissiontest":
                entity_ids = unquote_query_params_data(entity_ids)
            else:
                entity_ids = str(get_entity_from_slug(entity_type, entity_ids)).split()
        else:
            entity_ids = []

        valid_entities = list(validate_entities(entity_type, entity_ids))

        if is_student == "true":
            live_classes = LiveClasses.objects.filter(
                (Q(entity_id__in=valid_entities) if valid_entities else Q())
                & Q(entity_type=entity_type)
                & Q(is_active=True)
            )
        else:
            live_classes = LiveClasses.objects.filter(
                (Q(entity_id__in=valid_entities) if valid_entities else Q())
                & Q(entity_type=entity_type)
            )

        filtered_data = LiveClassFilter(request.GET, queryset=live_classes)
        paginator = self.pagination_class()
        page = paginator.paginate_queryset(filtered_data.qs, request, view=self)

        if page is not None:
            serializer = LiveClassesSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data
            return Response(
                {
                    "message": "Live classes retrieved successfully.",
                    "data": paginated_data,
                },
                status=status.HTTP_200_OK,
            )


class LiveClassDetailAPIView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    def get_object(self):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        if entity_type == "admissiontest":
            entity_id = slug
        else:
            entity_id = get_entity_from_slug(entity_type=entity_type, slug=slug)
        attrs = {
            "entity_id": entity_id,
            "entity_type": entity_type,
        }
        check_object(attrs)
        return self.get_queryset()

    def get_queryset(self):
        return get_or_not_found(LiveClasses.objects.all(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API for retrieving a single live class",
        description="Retrieve a single live class by its ID.",
        summary="EP-LIVECLASS-03",
        responses={200: LiveClassesSerializer},
    )
    def get(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["read"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        live_class = self.get_object()
        serializer = LiveClassesSerializer(live_class)
        return Response(
            {"message": "Live class retrieved successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for updating a live class",
        description="Update an existing live class by its ID.",
        summary="EP-LIVECLASS-04",
        request=LiveClassesSerializer,
        responses={200: LiveClassesSerializer},
    )
    def patch(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        live_class = self.get_object()
        serializer = LiveClassesSerializer(
            live_class, data=request.data, partial=True, context={"request": request}
        )
        if serializer.is_valid():
            live_class = serializer.save()
            return Response(
                {
                    "message": "Live class updated successfully.",
                    "data": LiveClassesSerializer(live_class).data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(
            {
                "message": "Error while updating live class.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    @extend_schema(
        operation_id="API for deleting a live class",
        description="Delete a live class by its ID.",
        summary="EP-LIVECLASS-05",
    )
    def delete(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        live_class = self.get_object()
        live_class.delete()
        return Response(
            {"message": "Live class deleted successfully."},
            status=status.HTTP_204_NO_CONTENT,
        )


class ClassScheduleListCreateAPIView(APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = []
        else:
            self.permission_classes = [AdminOnly]
        return super().get_permissions()

    @extend_schema(
        operation_id="EP-ClassSchedule-01",
        description="API for listing all the class schedules as per live classes.",
        summary="List all class schedules",
        responses={
            200: ClassScheduleSerializer(many=True),
        },
    )
    def get(self, request, *args, **kwargs):
        live_class_id = kwargs.get("live_class_id")
        class_schedules = ClassSchedule.objects.filter(
            live_class=live_class_id, is_active=True
        )
        serializer = ClassScheduleSerializer(class_schedules, many=True)
        return Response(
            {
                "message": "Class schedules have been retrieved successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="EP-ClassSchedule-02",
        description="API for creating a class schedule as per live classes.",
        summary="Create a class schedule",
        request=ClassScheduleSerializer,
        responses={
            201: ClassScheduleSerializer,
            400: None,
        },
    )
    def post(self, request, *args, **kwargs):
        serializer = ClassScheduleSerializer(data=request.data)
        if serializer.is_valid():
            class_schedule = serializer.save()
            return Response(
                {
                    "message": "Class schedule created successfully.",
                    "data": ClassScheduleSerializer(class_schedule).data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {
                "message": "Error while creating class schedule.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


class ClassScheduleDetailAPIView(APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = []
        else:
            self.permission_classes = [AdminOnly]
        return super().get_permissions()

    def get_object(self):
        return self.get_queryset()

    def get_queryset(self):
        return get_or_not_found(ClassSchedule.objects.all(), id=self.kwargs.get("pk"))

    @extend_schema(
        operation_id="API for retrieving a single live class schedule",
        description="Retrieve a single live class by its ID schedule.",
        summary="EP-SCHEDULE-03",
        responses={200: ClassScheduleSerializer},
    )
    def get(self, request, *args, **kwargs):
        live_class_schedule = self.get_object()
        serializer = ClassScheduleSerializer(live_class_schedule)
        return Response(
            {
                "message": "Live class schedule retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for updating a live class schedule",
        description="Update an existing live class by its ID schedule.",
        summary="EP-SCHEDULE-04",
        request=ClassScheduleSerializer,
        responses={200: ClassScheduleSerializer},
    )
    def patch(self, request, *args, **kwargs):
        live_class_schedule = self.get_object()
        serializer = ClassScheduleSerializer(
            live_class_schedule,
            data=request.data,
            partial=True,
            context={"request": request},
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Live class updated successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_200_OK,
            )
        return Response(
            {
                "message": "Error while updating live class schedule.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    @extend_schema(
        operation_id="API for deleting a live class schedule",
        description="Delete a live class by its ID schedule.",
        summary="EP-SCHEDULE-05",
    )
    def delete(self, request, *args, **kwargs):
        live_class = self.get_object()
        live_class.delete()
        return Response(
            {"message": "Live class schedule deleted successfully."},
            status=status.HTTP_204_NO_CONTENT,
        )


class BulkDeleteScheduleView(APIView):
    """
    API endpoint for deleting class schedules in bulk based on group_id.
    """

    def delete(self, request, group_id):
        affected_rows = ClassSchedule.objects.filter(group_id=group_id).delete()
        if affected_rows[0] == 0:
            return Response(
                {
                    "error": "No schedules found with the given group ID or already deleted"
                },
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(
            {"status": "Deleted all schedules for the group"},
            status=status.HTTP_204_NO_CONTENT,
        )


class GetLmsCourse(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET LMS Courses",
        description="""
        This API is to retrieve the list of all courses with is_lms as True.
        """,
        request=CourseSerializer,
        responses=CourseSerializer,
    )
    def get(self, request, *args, **kwargs):
        courses = Course.objects.filter(is_lms=True)
        serializer = CourseSerializer(courses, many=True)
        return Response(
            {"message": "LMS Courses retrieved successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )


class GetLmsAdmissionTest(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET LMS Admission Tests",
        description="""
        This API is to retrieve the list of all admission tests with is_lms as True.
        """,
        request=AdmissionTestSerializer,
        responses=AdmissionTestSerializer,
    )
    def get(self, request, *args, **kwargs):
        admission_tests = AdmissionTest.objects.filter(is_lms=True).order_by("id")
        serializer = AdmissionTestSerializer(admission_tests, many=True)
        return Response(
            {
                "message": "LMS Admission Tests retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ArtifactCreateView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API for creating an artifact",
        description="Create a new artifact with the specified type.",
        summary="EP-Artifacts-02",
        request=ArtifactSerializer,
        responses={201: ArtifactSerializer},
    )
    def post(self, request, *args, **kwargs):
        entity_type = request.data.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = ArtifactSerializer(
            data=request.data,
            context={"request_method": request.method},
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Artifact created successfully.", "data": serializer.data},
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {"message": "Error while creating artifact.", "errors": serializer.errors},
            status=status.HTTP_400_BAD_REQUEST,
        )


class LiveClassCreateView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API for creating a live class",
        description="Create a new live class.",
        summary="EP-LIVECLASS-02",
        request=LiveClassesSerializer,
        responses={201: LiveClassesSerializer},
    )
    def post(self, request, *args, **kwargs):
        entity_type = request.POST.get("entity_type")
        required_permissions = ["update"]
        if entity_type == "course" or entity_type == "admissiontest":
            module_code = "lms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = LiveClassesSerializer(
            data=request.data, context={"request": request}
        )
        if serializer.is_valid():
            live_class = serializer.save()
            return Response(
                {
                    "message": "Live class created successfully.",
                    "data": LiveClassesSerializer(live_class).data,
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(
            {
                "message": "Error while creating live class.",
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


class AudioVideoArtifactListAPIView(APIView):
    """
    List all artifacts of a audio and vidoe type
    """

    permission_classes = []
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="API for listing artifacts with type as audio and video",
        description="Retrieve a list of artifacts with type as audio and video",
        summary="EP-Artifacts-01",
        responses={200: ArtifactSerializer(many=True)},
        parameters=[
            OpenApiParameter(
                name="entity_id",
                description="List of entity IDs",
                required=False,
                type={"type": "array", "items": {"type": "integer"}},
                style="form",
                explode=True,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="is_student",
                description="Check if the user or guest is student/guest",
                required=False,
                type=OpenApiTypes.BOOL,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="title",
                description="title of Artifact",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="limit",
                description="Limit of responses",
                required=False,
                type=OpenApiTypes.INT,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="type",
                description="type can only be audio or audio",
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
    def get(self, request, entity_type):
        entity_ids = request.GET.getlist("entity_id")
        is_student = request.GET.get("is_student")
        response_limit = request.GET.get("limit")
        response_limit = int(response_limit) if response_limit else None
        valid_entities = list(validate_entities(entity_type, entity_ids))
        artifact_type = request.query_params.get("type")

        # Base query
        query = Q(entity_type=entity_type) & Q(is_active=True)

        # adding entity ID filter if valid entities exist
        if valid_entities:
            query &= Q(entity_id__in=valid_entities)

        # adding artifact filter according to the queryparams if provided else adding audio or video as the filter
        if artifact_type:
            query &= Q(type=artifact_type)
        else:
            query &= Q(type__in=[ArtifactChoices.AUDIO, ArtifactChoices.VIDEO])

        # adding filtering by active artifacts
        if is_student == "true":
            query &= Q(is_active=True)

        artifacts = Artifacts.objects.filter(query)[:response_limit]
        filtered_data = ArtifactFilter(request.GET, queryset=artifacts)

        paginator = self.pagination_class()
        page = paginator.paginate_queryset(filtered_data.qs, request, view=self)
        if page is not None:
            serializer = ArtifactSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            paginated_data = paginated_response.data
            return Response(
                {
                    "message": "Artifacts retrieved successfully.",
                    "data": paginated_data,
                },
                status=status.HTTP_200_OK,
            )

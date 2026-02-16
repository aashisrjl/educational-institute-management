from django.db.models import Q
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import filters, status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import get_or_not_found
from edu_platform.gallery.api.v1.filters import GalleryFilter
from edu_platform.gallery.api.v1.serializers import GallerySerializer
from edu_platform.gallery.models import Gallery
from edu_platform.users.mixins import CheckModulePermissionMixin


class GalleryDetailView(CheckModulePermissionMixin, APIView):
    def get_queryset(self):
        qs = Gallery.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET individual gallery image",
        description="""
        This API is to retrive the details of an image of gallery provided in the url.
        """,
        summary="EP-Gallery-03",
        request=GallerySerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type
        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = GallerySerializer(instance=instance)

        return Response(
            {
                "message": "Gallery Image Detail retrieved successfuly.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To PATCH individual gallery image",
        description="""
        This API is to update an image provided in the url.
        """,
        summary="EP-Gallery-04",
        request=GallerySerializer,
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type
        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = GallerySerializer(
            instance=instance,
            data=request.data,
            partial=True,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Gallery updated successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE individual gallery image",
        description="""
        This API is to delete an image provided in the url.
        """,
        summary="EP-Gallery-05",
        request=GallerySerializer,
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type

        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
        ):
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
                "message": "Gallery image deleted successfully.",
                "data": [],
            },
            status=status.HTTP_200_OK,
        )


class GalleryByEntityTypeAndIdView(CheckModulePermissionMixin, APIView):
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filter_class = GalleryFilter
    search_fields = [
        "title",
    ]

    permission_classes = []

    @extend_schema(
        operation_id="API To GET galleries according to the entity",
        description="""
        This API retrives the details of Galleries filtered according to the
        entity id and entity type that is provided in the url.
        """,
        summary="EP-GalleryByEntity-01",
        request=GallerySerializer,
        parameters=[
            OpenApiParameter(
                name="search",
                description="Search term to filter gallery images as per title",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="title",
                description="Title of the image",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        entity_id = get_entity_from_slug(entity_type, slug)

        gallery = Gallery.objects.filter(
            entity_id=entity_id,
            entity_type=entity_type,
        )
        filtered_data = GalleryFilter(request.GET, queryset=gallery)

        search_term = request.GET.get("search", None)
        if search_term:
            filtered_data = filtered_data.qs.filter(Q(title__icontains=search_term))
            serializer = GallerySerializer(filtered_data, many=True)
        else:
            serializer = GallerySerializer(filtered_data.qs, many=True)
        return Response(
            {
                "message": "Gallery retrieved successfully.",
                "data": serializer.data,
            }
        )

    @extend_schema(
        operation_id="API To add images in gallery",
        description="""
        This API is to add images in gallery.
        """,
        summary="EP-GalleryByEntity-02",
        request=GallerySerializer,
    )
    def post(self, request, *args, **kwargs):
        required_permissions = ["update"]
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        entity_id = get_entity_from_slug(entity_type, slug)

        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = GallerySerializer(
            data=request.data,
            context={
                "entity_id": entity_id,
                "entity_type": entity_type,
            },
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Gallery successfully created.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(
                {
                    "message": "Couldn't create gallery",
                    "data": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

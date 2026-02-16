from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import get_or_not_found
from edu_platform.rating.api.v1.serializers import UserRatingSerializer
from edu_platform.rating.models import UserRating
from edu_platform.users.mixins import CheckModulePermissionMixin


class RatingCreateView(CheckModulePermissionMixin, APIView):
    """
    ThiS API is for creating rating from students
    """

    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API for adding user rating",
        description="This API is for creating user rating as per entity_id and enttiy_type",
        summary="EP-Rating-02",
        request=UserRatingSerializer,
        responses={200: UserRatingSerializer},
    )
    def post(self, request, *args, **kwargs):
        serializer = UserRatingSerializer(
            data=request.data, context={"user": request.user}
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Rating added successfully!"
                if serializer.context.get("created")
                else "Rating updated successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class RatingListCreateView(CheckModulePermissionMixin, APIView):
    """
    This API is for creating and listing all the rating as per entity by admin
    """

    permission_classes = []

    @extend_schema(
        operation_id="API for getting all the rating as per entity",
        description="This API is for getting all the rating as per entity",
        summary="EP-RatingAdmin-01",
        request=UserRatingSerializer,
        responses={200: UserRatingSerializer},
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        slug = self.kwargs.get("slug")
        entity_type = kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        if entity_type == "college" or entity_type == "university":
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        ratings = UserRating.objects.filter(
            entity_id=entity_id, entity_type=entity_type
        )
        serializer = UserRatingSerializer(
            ratings,
            context={"entity_id": entity_id, "entity_type": entity_type},
            many=True,
        )
        return Response(
            {"message": "User rating fetched successfully!", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    def post(self, request, *args, **kwargs):
        pass
        # entity_id = kwargs.get("entity_id")
        # entity_type = kwargs.get("entity_type")
        # pending


class RatingDetailView(APIView):
    """
    Single User Rating, updating it, deleting it as per entity
    """

    queryset = UserRating.objects.all()

    def get_object(self):
        rating_id = self.kwargs.get("id")
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        return get_or_not_found(
            self.queryset, id=rating_id, entity_id=entity_id, entity_type=entity_type
        )

    @extend_schema(
        operation_id="API for getting single user rating",
        description="This API is for getting single user rating as per entity",
        summary="EP-RatingAdmin-03",
        request=UserRatingSerializer,
        responses={200: UserRatingSerializer},
    )
    def get(self, request, *args, **kwargs):
        serializer = UserRatingSerializer(self.get_object())
        return Response(
            {
                "message": "Single user rating fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for updating single user rating",
        description="This API is for updating single user rating as per entity",
        summary="EP-RatingAdmin-04",
        request=UserRatingSerializer,
        responses={200: UserRatingSerializer},
    )
    def patch(self, request, *args, **kwargs):
        serializer = UserRatingSerializer(
            self.get_object(), data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "User Rating updated successfully!", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API for deleting user rating",
        description="This API is for deleting user rating as per entity",
        summary="EP-RatingAdmin-05",
        request=UserRatingSerializer,
        responses={200: UserRatingSerializer},
    )
    def delete(self, request, *args, **kwargs):
        user_rating = self.get_object()
        user_rating.delete()
        return Response(
            {"message": "User Rating deleted succssfully!", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )

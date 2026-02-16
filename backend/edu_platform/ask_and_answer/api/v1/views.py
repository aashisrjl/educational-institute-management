from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.ask_and_answer.api.v1.serializers import (
    AskAndAnswerAskTextSerializer,
    AskAndAnswerSerializer,
    FAQSerializer,
)
from edu_platform.ask_and_answer.models import FAQ, AskAndAnswer
from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import get_or_not_found
from edu_platform.users.mixins import CheckModulePermissionMixin


class FAQDetailView(CheckModulePermissionMixin, APIView):
    """
    This API allows updating, deleting and retrieving individual FAQ.
    Updating and deleting FAQs can only be performed by admin.
    Retrieving FAQ based on the id can be done by authenticated users.
    """

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = FAQ.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET individual faq",
        description="""
        This API is to retrive the details of a faq provided in the url.
        """,
        summary="EP-FAQ-03",
        request=FAQSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type
        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
            or entity_type == "course"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response
        serializer = FAQSerializer(instance)
        return Response(
            {
                "message": "FAQ retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To PATCH individual FAQ",
        description="""
        This API is to update a faq provided in the url.
        """,
        summary="EP-FAQ-04",
        request=FAQSerializer,
    )
    def patch(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type
        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
            or entity_type == "course"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = FAQSerializer(instance=instance, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "FAQ updated successully.",
                "data": serializer.data,
            }
        )

    @extend_schema(
        operation_id="API To DELETE individual article",
        description="""
        This API is to delete a FAQ provided in the url.
        """,
        summary="EP-FAQ-05",
        request=FAQSerializer,
    )
    def delete(self, request, *args, **kwargs):
        required_permissions = ["update"]
        instance = self.get_object()
        entity_type = instance.entity_type

        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
            or entity_type == "course"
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
                "message": "FAQ deleted successfully.",
                "data": [],
            },
            status=status.HTTP_204_NO_CONTENT,
        )


class AskAndAnswerUpdateAskTextView(CheckModulePermissionMixin, APIView):
    """
    This API allows the authenticated users to update question
    of QuestionAndAnswer.
    """

    permission_classes = []

    def get_queryset(self):
        qs = AskAndAnswer.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To PATCH individual question of QuestionAndAnswer",
        description="""
        This API is to update a question and answer provided in the url.
        Answers can only be written from the patch method.
        """,
        summary="EP-AskAndAnswer-04",
        request=AskAndAnswerAskTextSerializer,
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

        serializer = AskAndAnswerAskTextSerializer(
            instance=instance,
            data=request.data,
            context={"user": request.user},
            partial=True,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Question of QuestionAndAnswer updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class AskAndAnswerDetailView(CheckModulePermissionMixin, APIView):
    """
    This API allows authenticated users to update answers
    and delete question and answer.
    Any users can retrieve the question answer detail.
    """

    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = []
        return super().get_permissions()

    def get_queryset(self):
        qs = AskAndAnswer.objects.all()
        return qs

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        return object

    @extend_schema(
        operation_id="API To GET individual question and answer",
        description="""
        This API retrives the details of a AskAndAnswer provided in the url.
        """,
        summary="EP-AskAndAnswer-01",
        request=AskAndAnswerSerializer,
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

        serializer = AskAndAnswerSerializer(instance, context={"user": request.user})
        return Response(
            {
                "message": "Question and Answer retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To PATCH individual question and answer",
        description="""
        This API updates an answer of the AskAndAnswer that is provided in the url.
        Answers can only be written from the patch method.
        """,
        summary="EP-AskAndAnswer-04",
        request=AskAndAnswerSerializer,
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

        serializer = AskAndAnswerSerializer(
            instance=instance,
            data=request.data,
            context={"user": request.user},
            partial=True,
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Question and Answer retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To DELETE individual question answers",
        description="""
        This API deletes AskAndAnswer provided in the url.
        """,
        summary="EP-AskAndAnswer-05",
        request=AskAndAnswerSerializer,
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
                "message": "Question answer deleted successfully.",
                "data": [],
            },
            status=status.HTTP_204_NO_CONTENT,
        )


class AskAndAnswerByEntityTypeAndIdView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API To GET question and answer according to the entity",
        description="""
        This API retrives the details of AskAndAnswers filtered according to the
        entity id and entity type that is provided in the url.
        """,
        summary="EP-AskAndAnswerByEntity-01",
        request=AskAndAnswerSerializer,
    )
    def get(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)

        ask_and_answer = AskAndAnswer.objects.filter(
            entity_id=entity_id,
            entity_type=entity_type,
        )
        serializer = AskAndAnswerSerializer(ask_and_answer, many=True)
        return Response(
            {
                "message": "AskAndAnswer retrieved successfully.",
                "data": serializer.data,
            }
        )

    @extend_schema(
        operation_id="API To Post Questions for Q&A section",
        description="""
        This API is to create a question for the Q&A section according to the entity id and type provided in the url.
        A question can only be created by users with the role of Student.
        """,
        summary="EP-AskAndAnswerByEntity-02",
        request=AskAndAnswerAskTextSerializer,
    )
    def post(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)
        serializer = AskAndAnswerAskTextSerializer(
            data=request.data,
            context={
                "user": request.user,
                "entity_id": entity_id,
                "entity_type": entity_type,
            },
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"message": "Question successfully created.", "data": serializer.data},
            status=status.HTTP_201_CREATED,
        )


class FAQByEntityTypeAndIdView(CheckModulePermissionMixin, APIView):
    def get_permissions(self):
        if self.request.method == "GET":
            self.permission_classes = [IsAuthenticated]
        return super().get_permissions()

    @extend_schema(
        operation_id="API To GET FAQ according to the entity",
        description="""
        This API retrives the details of FAQs filtered according to the
        entity id and entity type that is provided in the url.
        """,
        summary="EP-FAQByEntity-01",
        request=FAQSerializer,
    )
    def get(self, request, *args, **kwargs):
        required_permissions = ["read"]
        entity_type = self.kwargs.get("entity_type")
        slug = self.kwargs.get("slug")
        entity_id = get_entity_from_slug(entity_type, slug)

        if (
            entity_type == "college"
            or entity_type == "school"
            or entity_type == "university"
            or entity_type == "course"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        faq = FAQ.objects.filter(
            entity_id=entity_id,
            entity_type=entity_type,
        )
        serializer = FAQSerializer(faq, many=True)
        return Response(
            {
                "message": "FAQs retrieved successfully.",
                "data": serializer.data,
            }
        )

    @extend_schema(
        operation_id="API To Post FAQ",
        description="""
        This API is to create a FAQ with the entity id and type provided in the url.
        """,
        summary="EP-FAQByEntity-02",
        request=FAQSerializer,
        responses={200: FAQSerializer},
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
            or entity_type == "course"
        ):
            module_code = "cms"
        else:
            raise ValidationError({"message": "Invalid entity_type.", "data": []})

        has_permission, error_response = self.has_permission(
            request, module_code, required_permissions
        )
        if not has_permission:
            return error_response

        serializer = FAQSerializer(
            data=request.data,
            context={
                "entity_id": entity_id,
                "entity_type": entity_type,
            },
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "FAQ created successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )


class LatestAskAndAnswerView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API To GET the latest question and answer according to the entity",
        description="""
        This API retrives the latest AskAndAnswers filtered according to the
        entity id and entity type that is provided in the url.
        """,
        summary="EP-AskAndAnswerByEntity-01",
        request=AskAndAnswerSerializer,
    )
    def get(self, request, *args, **kwargs):
        slug = self.kwargs.get("slug")
        entity_type = self.kwargs.get("entity_type")
        entity_id = get_entity_from_slug(entity_type, slug)

        ask_and_answer = AskAndAnswer.objects.filter(
            entity_id=entity_id,
            entity_type=entity_type,
        ).order_by("-id")[:3]
        serializer = AskAndAnswerSerializer(ask_and_answer, many=True)
        return Response(
            {
                "message": "AskAndAnswer retrieved successfully.",
                "data": serializer.data,
            }
        )

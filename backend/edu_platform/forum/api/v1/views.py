from django.conf import settings
from django.db.models import (
    BooleanField,
    Case,
    CharField,
    Count,
    Exists,
    F,
    IntegerField,
    OuterRef,
    Subquery,
    Value,
    When,
)
from django.db.models.functions import Concat
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.types import OpenApiTypes
from drf_spectacular.utils import OpenApiParameter, extend_schema
from rest_framework import filters, status
from rest_framework.exceptions import ValidationError
from rest_framework.generics import GenericAPIView, ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.common.models import BaseBookmark
from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.pagination import CustomPageNumberPagination
from edu_platform.core.permissions import IsOwnerOrAdmin, IsOwnerOrReadOnly
from edu_platform.core.utils import get_or_not_found
from edu_platform.forum.api.v1.serializers import (
    AdminForumDetailSerializer,
    CommentSerializer,
    ForumFilterSet,
    ForumSerializer,
    LikeForumSerializer,
    ReportForumSerializer,
)
from edu_platform.forum.models import Comment, Forum, LikeForum, ReportForum
from edu_platform.users.mixins import CheckModulePermissionMixin
from edu_platform.users.model_choices import WorkSpaceChoices


class ForumCommentView(CheckModulePermissionMixin, GenericAPIView):
    serializer_class = CommentSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        has_liked_subquery = LikeForum.objects.filter(
            entity_id=OuterRef("id"),
            entity_type="comment",
            created_by=self.request.user,
        )

        return (
            Comment.objects.annotate(
                has_liked=Exists(has_liked_subquery),
                editable=Case(
                    When(created_by=self.request.user, then=Value(True)),
                    default=Value(False),
                    output_field=BooleanField(),
                ),
            )
            .filter(forum=self.kwargs.get("forum_id"), parent__isnull=True)
            .order_by("-is_pinned_comment", "-created_at")
        )

    @extend_schema(
        operation_id="API To Create Comment In Forum",
        description="API To Create Comment",
        request=CommentSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(
            data=request.data,
        )
        serializer.is_valid(raise_exception=True)
        comment = serializer.save(created_by=request.user)

        # adding editable flag in the response of post api
        editable = comment.created_by == request.user

        response_data = serializer.data
        response_data["editable"] = editable

        return Response(
            {
                "message": "Comment created successfully.",
                "data": response_data,
            },
            status=status.HTTP_201_CREATED,
        )

    @extend_schema(
        operation_id="API To Retrieve Comments from Forum",
        description="API To Retrive Comments",
        request=CommentSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = self.get_serializer(self.get_queryset(), many=True)
        return Response(
            {"message": "Comments retrieved successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )


class CommentDetailView(CheckModulePermissionMixin, GenericAPIView):
    # queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    pagination_class = None

    def get_queryset(self):
        has_liked_subquery = LikeForum.objects.filter(
            entity_id=OuterRef("id"),
            entity_type="comment",
            created_by=self.request.user,
        )

        return Comment.objects.annotate(
            has_liked=Exists(has_liked_subquery),
            editable=Case(
                When(created_by=self.request.user, then=Value(True)),
                default=Value(False),
                output_field=BooleanField(),
            ),
        )

    def get_permissions(self):
        if self.request.method in ("PATCH", "DELETE"):
            permission_classes = [IsOwnerOrAdmin]
        else:
            permission_classes = []
        return [permission() for permission in permission_classes]

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        self.check_object_permissions(self.request, object)
        return object

    @extend_schema(
        operation_id="API To Retrieve Particular Comment",
        description="API To Retieve Particular Comment",
        request=CommentSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = self.get_serializer(self.get_object())
        return Response(
            {"message": "Comment retrieved successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Update Particular Comment",
        description="API To Update Particular Comment",
        request=CommentSerializer,
    )
    def patch(self, request, *args, **kwargs):
        serializer = self.get_serializer(
            data=request.data, instance=self.get_object(), partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(created_by=request.user)
        return Response(
            {"message": "Comment updated successfully.", "data": serializer.data},
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Remove Particular Comment",
        description="API To Remove Particular Comment",
        request=CommentSerializer,
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        # Deleting reports made to the comment if the comment is deleted.
        ReportForum.objects.filter(
            entity_id=instance.id, entity_type="comment"
        ).delete()
        instance.delete()
        return Response(
            {"message": "Comment deleted successfully.", "data": []},
            status=status.HTTP_204_NO_CONTENT,
        )


class ForumDetailView(CheckModulePermissionMixin, GenericAPIView):
    serializer_class = ForumSerializer

    def get_queryset(self):
        has_liked_subquery = LikeForum.objects.filter(
            entity_id=OuterRef("id"),
            entity_type="forum",
            created_by=self.request.user,
        )

        qs = Forum.objects.annotate(has_liked=Exists(has_liked_subquery)).order_by(
            "-created_at"
        )
        if self.request.user.role.code == "student":
            qs = qs.filter(is_active=True)
        return qs

    def get_permissions(self):
        if self.request.method == "PATCH":
            self.permission_classes = [IsOwnerOrReadOnly]
        elif self.request.method == "DELETE":
            self.permission_classes = [IsOwnerOrAdmin]
        else:
            self.permission_classes = [IsAuthenticated]
        return super().get_permissions()

    def get_object(self):
        object = get_or_not_found(self.get_queryset(), id=self.kwargs.get("pk"))
        self.check_object_permissions(self.request, object)
        return object

    @extend_schema(
        operation_id="API To Retrieve Particular Forum",
        description="API To Retrieve Particular Forum",
        request=ForumSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = self.get_serializer(instance=self.get_object())
        return Response(
            {
                "message": "Forum retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Update Particular Forum",
        description="API To Update Particular Forum",
        request=ForumSerializer,
    )
    def patch(self, request, *args, **kwargs):
        serializer = self.get_serializer(
            data=request.data, instance=self.get_object(), partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Forum updated successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        operation_id="API To Remove Particular Forum",
        description="API To Delete Forum",
        request=ForumSerializer,
    )
    def delete(self, request, *args, **kwargs):
        instance = self.get_object()
        # Deleting reports of a forum if the forum is deleted.
        ReportForum.objects.filter(entity_id=instance.id, entity_type="forum").delete()
        instance.delete()
        return Response(
            {
                "message": "Forum deleted successfully.",
                "data": [],
            },
            status=status.HTTP_204_NO_CONTENT,
        )


class ForumView(CheckModulePermissionMixin, ListAPIView):
    serializer_class = ForumSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_class = ForumFilterSet
    search_fields = ["question_text", "created_at"]

    def get_queryset(self):
        slug = self.request.GET.get("slug")
        entity_type = self.request.GET.get("entity_type")
        user = self.request.user

        has_liked_subquery = LikeForum.objects.filter(
            entity_id=OuterRef("id"),
            entity_type="forum",
            created_by=user,
        )

        is_admin_comment_subquery = Comment.objects.filter(
            forum=OuterRef("id"),
            created_by__role__workspace__in=[
                WorkSpaceChoices.SUPER_ADMIN,
                WorkSpaceChoices.ADMIN,
            ],
        )

        bookmark_id_subquery = BaseBookmark.objects.filter(
            user=user, entity_id=OuterRef("id"), entity_type="forum"
        ).values("id")[:1]

        qs = Forum.objects.annotate(
            total_comments=Count("comments"),
            has_liked=Exists(has_liked_subquery),
            is_admin_comment_subquery=Exists(is_admin_comment_subquery),
            bookmark_id=Subquery(
                bookmark_id_subquery, output_field=IntegerField(null=True)
            ),
            editable=Case(
                When(created_by=user, then=Value(True)),
                default=Value(False),
                output_field=BooleanField(),
            ),
        )

        if slug and entity_type:
            entity_id = get_entity_from_slug(entity_type, slug)
            qs = qs.filter(
                entity_id=entity_id,
                entity_type=entity_type,
            ).order_by("-created_at")
        elif slug or entity_type:
            raise ValidationError(
                {
                    "message": "Both entity_id and entity_type must be provided or neither should be provided.",
                    "data": [],
                },
                status=status.HTTP_200_OK,
            )
        else:
            qs = qs.filter(entity_id__isnull=True, entity_type__isnull=True).order_by(
                "-created_at"
            )
        if user.role.code == "student":
            self_forum = self.request.query_params.get("self_forum")
            if self_forum and self_forum == "true":
                qs = qs.filter(created_by=user)
            else:
                qs = qs.filter(is_active=True)
        return qs

    def get_permissions(self):
        if self.request.method == "POST":
            self.permission_classes = [IsOwnerOrReadOnly]
        else:
            self.permission_classes = [IsAuthenticated]
        return super().get_permissions()

    @extend_schema(
        operation_id="API To Create Forum",
        description="""
        This api is to create forum and can only be created by student user.
        """,
        request=ForumSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(
            data=request.data,
            context={
                "user": request.user,
            },
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {
                "message": "Forum created successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    @extend_schema(
        operation_id="API To Retrieve Forums ",
        description="""
        This api is to get the list of forums. It returns paginated data and also supports
        search and filter.
        to search data, "search" query_param can be used and can be seach based on question_text
        and created_at.Example:
        /?search=this is question
        It also has filter based on created_at date range. To filter data based
        on created_at date range, "start_date" and "end_date" query_params can be used. Example:
        /?start_date=2023-01-20&end_date=2023-01-25  , then it returns data from 2023-01-20 to 2023-01-25.
        """,
        request=ForumSerializer,
        parameters=[
            OpenApiParameter(
                name="slug",
                description="slug of the entity to filter by.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="entity_type",
                description="type of the entity to filter by.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        response = self.list(request, *args, **kwargs)
        return Response(
            {
                "message": "Forums retrieved successfully.",
                "data": response.data,
            },
            status=status.HTTP_200_OK,
        )


class ReportForumView(CheckModulePermissionMixin, APIView):
    pagination_class = CustomPageNumberPagination

    @extend_schema(
        operation_id="API To POST Report For Forum/Comment",
        description="""
        This api creates a report for a forum or a comment according to the
        entity id and type provided in the request body.
        """,
        request=ReportForumSerializer,
        responses=ReportForumSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = ReportForumSerializer(
            data=request.data, context={"user": request.user}
        )
        serializer.is_valid(raise_exception=True)
        serializer.save(created_by=request.user)
        return Response(
            {"message": "Report submit successfully.", "data": serializer.data}
        )

    @extend_schema(
        operation_id="API To GET Report For Forum/Comment",
        description="""
        This api retrieves all the reported forum/comments.
        """,
        request=ReportForumSerializer,
        responses=ReportForumSerializer,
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
    def get(self, request, *args, **kwargs):
        paginator = self.pagination_class()

        forum_subquery = Forum.objects.filter(id=OuterRef("entity_id")).values(
            "question_text"
        )[:1]
        comment_subquery = Comment.objects.filter(id=OuterRef("entity_id")).values(
            "text_content"
        )[:1]
        forum_id_subquery = Comment.objects.filter(id=OuterRef("entity_id")).values(
            "forum_id"
        )[:1]

        report_qs = ReportForum.objects.annotate(
            full_name=Case(
                When(
                    created_by__student_profile__middle_name__isnull=False,
                    then=Concat(
                        F("created_by__student_profile__first_name"),
                        Value(" "),
                        F("created_by__student_profile__middle_name"),
                        Value(" "),
                        F("created_by__student_profile__last_name"),
                    ),
                ),
                default=Concat(
                    F("created_by__student_profile__first_name"),
                    Value(" "),
                    F("created_by__student_profile__last_name"),
                ),
            ),
            text_content=Case(
                When(entity_type="forum", then=Subquery(forum_subquery)),
                When(entity_type="comment", then=Subquery(comment_subquery)),
                default=Value(None),
            ),
            forum_id=Case(
                When(entity_type="forum", then=F("entity_id")),
                When(
                    entity_type="comment",
                    then=Subquery(forum_id_subquery, output_field=IntegerField()),
                ),
                default=Value(None),
            ),
        )
        page = paginator.paginate_queryset(report_qs, request)
        if page is not None:
            serializer = ReportForumSerializer(page, many=True)
            paginated_response = paginator.get_paginated_response(serializer.data)
            return Response(
                {
                    "message": "Reports retrieved successfully.",
                    "data": paginated_response.data,
                }
            )
        serializer = ReportForumSerializer(report_qs, many=True)
        return Response(
            {"message": "Reports retrieved successfully.", "data": serializer.data}
        )


class LikeForumView(APIView):
    @extend_schema(
        operation_id="API To CREATE or DELETE Like For Forum/Comment",
        description="""
        This api creates a like model instance according to the entity id and type
        if the like instance exists else it deletes the like instance.
        """,
        request=LikeForumSerializer,
        responses=LikeForumSerializer,
    )
    def post(self, request, *args, **kwargs):
        serializer = LikeForumSerializer(
            data=request.data, context={"user": request.user}
        )
        serializer.is_valid(raise_exception=True)
        is_liked, like = serializer.save(created_by=request.user)
        entity_id = request.data.get("entity_id")
        entity_type = request.data.get("entity_type")
        if entity_type == "forum":
            serializer = ForumSerializer(
                Forum.objects.get(id=entity_id), context={"request": request}
            )
        if entity_type == "comment":
            serializer = CommentSerializer(
                Comment.objects.get(id=entity_id), context={"request": request}
            )
        return Response(
            {
                "message": "Like added successfully."
                if is_liked
                else "Like removed successfully.",
                "data": serializer.data,
            }
        )


class BookmarkedForumView(CheckModulePermissionMixin, ListAPIView):
    serializer_class = ForumSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_class = ForumFilterSet
    search_fields = ["question_text", "created_at"]
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        slug = self.request.GET.get("slug")
        entity_type = self.request.GET.get("entity_type")
        user = self.request.user

        has_liked_subquery = LikeForum.objects.filter(
            entity_id=OuterRef("id"),
            entity_type="forum",
            created_by=user,
        )

        is_admin_comment_subquery = Comment.objects.filter(
            forum=OuterRef("id"),
            created_by__role__workspace__in=[
                WorkSpaceChoices.SUPER_ADMIN,
                WorkSpaceChoices.ADMIN,
            ],
        )

        bookmark_id_subquery = BaseBookmark.objects.filter(
            user=user, entity_id=OuterRef("id"), entity_type="forum"
        ).values("id")[:1]

        bookmarked_forum_ids = list(
            BaseBookmark.objects.filter(
                user=user,
                entity_type="forum",
            ).values_list("entity_id", flat=True)
        )

        qs = Forum.objects.filter(id__in=bookmarked_forum_ids).annotate(
            total_comments=Count("comments"),
            has_liked=Exists(has_liked_subquery),
            is_admin_comment_subquery=Exists(is_admin_comment_subquery),
            bookmark_id=Subquery(
                bookmark_id_subquery, output_field=IntegerField(null=True)
            ),
        )

        if slug and entity_type:
            entity_id = get_entity_from_slug(entity_type, slug)
            qs = qs.filter(
                entity_id=entity_id,
                entity_type=entity_type,
            ).order_by("-created_at")
        elif slug or entity_type:
            raise ValidationError(
                {
                    "message": "Both entity_id and entity_type must be provided or neither should be provided.",
                    "data": [],
                },
            )
        else:
            qs = qs.filter(entity_id__isnull=True, entity_type__isnull=True).order_by(
                "-created_at"
            )
        if user.role.code == "student":
            self_forum = self.request.query_params.get("self_forum")
            if self_forum and self_forum == "true":
                qs = qs.filter(created_by=user)
            else:
                qs = qs.filter(is_active=True)
        return qs

    @extend_schema(
        operation_id="API To Retrieve Bookmarked Forums ",
        description="""
        This api is to get the list of forums that have been bookmarked. It returns paginated data and also supports
        search and filter.
        to search data, "search" query_param can be used and can be seach based on question_text
        and created_at.Example:
        /?search=this is question
        It also has filter based on created_at date range. To filter data based
        on created_at date range, "start_date" and "end_date" query_params can be used. Example:
        /?start_date=2023-01-20&end_date=2023-01-25  , then it returns data from 2023-01-20 to 2023-01-25.
        """,
        request=ForumSerializer,
        parameters=[
            OpenApiParameter(
                name="slug",
                description="slug of the entity to filter by.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
            OpenApiParameter(
                name="entity_type",
                description="type of the entity to filter by.",
                required=False,
                type=OpenApiTypes.STR,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        response = self.list(request, *args, **kwargs)
        return Response(
            {
                "message": "Forums retrieved successfully.",
                "data": response.data,
            },
            status=status.HTTP_200_OK,
        )


class AdminForumDetailView(CheckModulePermissionMixin, GenericAPIView):
    serializer_class = AdminForumDetailSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Forum.objects.filter(id=self.kwargs.get("forum_id"))
            .annotate(
                profile_picture=Concat(
                    Value(settings.MEDIA_URL),
                    F("created_by__student_profile__profile_picture"),
                    output_field=CharField(),
                ),
                total_comments=Count("comments"),
            )
            .first()
        )

    @extend_schema(
        operation_id="API To Retrieve Comments from Forum",
        description="API To Retrive Comments",
        request=AdminForumDetailSerializer,
    )
    def get(self, request, *args, **kwargs):
        serializer = self.get_serializer(self.get_queryset())
        return Response(
            {
                "message": "Forum detail retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class ReportForumDetailView(APIView):
    @extend_schema(
        operation_id="API To Delete Reported Forums",
        description="""API to delete reported forums according to the id provided in
        the url.""",
    )
    def delete(self, request, pk, *args, **kwargs):
        reported_forums_qs = ReportForum.objects.filter(id=pk)
        if reported_forums_qs:
            reported_forums_qs.first().delete()
            return Response({"message": "Report deleted successfully.", "data": []})
        return Response(
            {
                "message": "Report not found",
                "data": [],
            },
            status=status.HTTP_404_NOT_FOUND,
        )

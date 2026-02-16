from django.urls import path

from edu_platform.forum.api.v1.views import (
    AdminForumDetailView,
    BookmarkedForumView,
    CommentDetailView,
    ForumCommentView,
    ForumDetailView,
    ForumView,
    LikeForumView,
    ReportForumDetailView,
    ReportForumView,
)

app_name = "forum"

urlpatterns = [
    path(
        "",
        ForumView.as_view(),
        name="forum-list-create",
    ),
    path("<int:pk>/", ForumDetailView.as_view(), name="forum-detail"),
    path(
        "forum_id/<int:forum_id>/comment/",
        ForumCommentView.as_view(),
        name="comment-list-create",
    ),
    path(
        "<int:forum_id>/comment/<int:pk>/",
        CommentDetailView.as_view(),
        name="comment-detail",
    ),
    path(
        "report-forum/",
        ReportForumView.as_view(),
        name="report-forum",
    ),
    path(
        "like-forum/",
        LikeForumView.as_view(),
        name="like-forum",
    ),
    path(
        "bookmark-forum/",
        BookmarkedForumView.as_view(),
        name="bookmark-forum",
    ),
    path(
        "forum-detail/<int:forum_id>/",
        AdminForumDetailView.as_view(),
        name="comment-list-create",
    ),
    path(
        "report-forum-detail/<int:pk>/",
        ReportForumDetailView.as_view(),
        name="report-forum-detail",
    ),
]

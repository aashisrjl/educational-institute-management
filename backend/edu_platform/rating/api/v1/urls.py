from django.urls import path

from edu_platform.rating.api.v1.views import (
    RatingCreateView,
    RatingDetailView,
    RatingListCreateView,
)

app_name = "rating"

urlpatterns = [
    path("ratings/", RatingCreateView.as_view(), name="ratings"),
    # for admin create update delete and view rating
    path(
        "ratings/<str:entity_type>/<slug:slug>/",
        RatingListCreateView.as_view(),
        name="rating_by_entity_id_type_admin_view_create_list",
    ),
    path(
        "ratings/<str:entity_type>/<slug:slug>/<int:id>/",
        RatingDetailView.as_view(),
        name="rating_by_entity_id_type_admin_view_detail",
    ),
]

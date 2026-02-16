from django.urls import path

from edu_platform.gallery.api.v1.views import (
    GalleryByEntityTypeAndIdView,
    GalleryDetailView,
)

app_name = "common"

urlpatterns = [
    path(
        "gallery-detail/<int:pk>/", GalleryDetailView.as_view(), name="gallery_detail"
    ),
    path(
        "galleries/<str:entity_type>/<slug:slug>/",
        GalleryByEntityTypeAndIdView.as_view(),
        name="gallery-by-entity",
    ),
]

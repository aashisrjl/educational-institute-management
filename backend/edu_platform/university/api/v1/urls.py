from django.urls import path

from edu_platform.university.api.v1.views import (
    UniversityAllDetailsView,
    UniversityDetailView,
    UniversityListCreateView,
)

app_name = "university"

urlpatterns = [
    path(
        "universities/", UniversityListCreateView.as_view(), name="course-list-create"
    ),
    path(
        "universities/<slug:slug>/",
        UniversityDetailView.as_view(),
        name="course-detail",
    ),
    path(
        "university-all-details/<slug:slug>/",
        UniversityAllDetailsView.as_view(),
        name="university-all-details",
    ),
]

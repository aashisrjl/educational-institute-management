from django.urls import path

from edu_platform.entrance.api.v1.views import (
    AdmissionTestByUniversityView,
    AdmissionTestCreateView,
    AdmissionTestDetailView,
    UniversityAdminListAPIView,
    UniversityListAPIView,
)

app_name = "entrance"

urlpatterns = [
    path(
        "list-university-test/",
        UniversityAdminListAPIView.as_view(),
        name="list-university-test",
    ),
    path(
        "list-university-admissiontest/",
        UniversityListAPIView.as_view(),
        name="list-university-admissiontest",
    ),
    path("admission-test/", AdmissionTestCreateView.as_view(), name="admission-test"),
    path(
        "admission-test/<int:pk>/",
        AdmissionTestDetailView.as_view(),
        name="admission-test-detail",
    ),
    path(
        "admission-test-by-university/<int:pk>/",
        AdmissionTestByUniversityView.as_view(),
        name="admission-test-by-university",
    ),
]

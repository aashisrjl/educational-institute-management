from django.urls import path

from .views import (
    AdmissionDetailView,
    AdmissionListBySchoolView,
    AdmissionListView,
    ProgramDetailView,
    ProgramListBySchoolView,
    ProgramListView,
    SchoolAllDetailsView,
    SchoolDetailView,
    SchoolLevelListView,
    SchoolListCreateView,
    SchoolLocationView,
)

app_name = "school"

urlpatterns = [
    path("programs/", ProgramListView.as_view(), name="program_list"),
    path("programs/<int:pk>/", ProgramDetailView.as_view(), name="program_detail"),
    path("admissions/", AdmissionListView.as_view(), name="admission_list"),
    path(
        "admissions/<int:pk>/", AdmissionDetailView.as_view(), name="admission_detail"
    ),
    path(
        "school-all-details/<slug:slug>/",
        SchoolAllDetailsView.as_view(),
        name="school_all_details",
    ),
    path("schools/", SchoolListCreateView.as_view(), name="school_list"),
    path("schools/<slug:slug>/", SchoolDetailView.as_view(), name="school_detail"),
    path(
        "school-levels/",
        SchoolLevelListView.as_view(),
        name="school-levels",
    ),
    path(
        "programs-by-school/<slug:slug>/",
        ProgramListBySchoolView.as_view(),
        name="program-list-by-school",
    ),
    path(
        "admissions-by-school/<slug:slug>/",
        AdmissionListBySchoolView.as_view(),
        name="admission-list-by-school",
    ),
    path(
        "school-location/<slug:slug>/",
        SchoolLocationView.as_view(),
        name="school-location",
    ),
]

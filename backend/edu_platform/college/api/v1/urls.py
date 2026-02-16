from django.urls import path

from edu_platform.college.api.v1.views import (
    CollegeAllDetailsView,
    CollegeDetailView,
    CollegeListCreateView,
    CollegeLocationView,
    CollegeUniversityDeleteView,
    CompareCollegesView,
    CourseCollegeLinkDetailView,
    CourseFeesView,
    GetCourseFeesView,
)

app_name = "college"


urlpatterns = [
    path("colleges/", CollegeListCreateView.as_view(), name="college-list-create"),
    path("colleges/<slug:slug>/", CollegeDetailView.as_view(), name="college-detail"),
    path(
        "colleges-all-details/<slug:slug>/",
        CollegeAllDetailsView.as_view(),
        name="college-all-details",
    ),
    path(
        "college-university/<int:college_id>/<int:university_id>/",
        CollegeUniversityDeleteView.as_view(),
        name="college-university",
    ),
    path(
        "course-fees-college/<str:entity_type>/<slug:slug>/",
        GetCourseFeesView.as_view(),
        name="college-course-fees",
    ),
    path(
        "course-fees-college/",
        CourseFeesView.as_view(),
        name="college-course-fees",
    ),
    path("compare-colleges/", CompareCollegesView.as_view(), name="compare-colleges"),
    path(
        "course-fees-college/<int:id>/",
        CourseCollegeLinkDetailView.as_view(),
        name="course_college_link_detail",
    ),
    path(
        "college-location/<slug:slug>/",
        CollegeLocationView.as_view(),
        name="college-location",
    ),
]

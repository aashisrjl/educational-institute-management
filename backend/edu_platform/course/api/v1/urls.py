from django.urls import path

from edu_platform.course.api.v1.views import (
    CollegeCourseListView,
    CollegeCourseView,
    CompareCoursesView,
    CourseAllDetailsView,
    CourseDetailView,
    CourseListCreateView,
    CourseTitleContentView,
    CourseUniversityView,
    JobProspectusCreateView,
    JobProspectusDetailView,
    JobProspectusListView,
    SemesterWiseSyllabusView,
    StudentHomePageCoursesView,
    SyllabusDetailEntryView,
    SyllabusDetailListCreateView,
    SyllabusListCreateView,
)

app_name = "course"

urlpatterns = [
    path("courses/", CourseListCreateView.as_view(), name="course-list-create"),
    path("courses/<slug:slug>/", CourseDetailView.as_view(), name="course-detail"),
    path(
        "course-uni/<int:uni_id>/",
        CourseUniversityView.as_view(),
        name="course-uni-detail",
    ),
    path(
        "college-uni-course/<slug:slug>/",
        CollegeCourseView.as_view(),
        name="college-course",
    ),
    # here code is why_this_course and other will be criteria
    path(
        "course-title-content/<str:code>/<slug:slug>/",
        CourseTitleContentView.as_view(),
        name="course_title_content",
    ),
    path(
        "job-prospectus-list/<slug:slug>/",
        JobProspectusListView.as_view(),
        name="job_prospectus_list",
    ),
    path(
        "job-prospectus/",
        JobProspectusCreateView.as_view(),
        name="job_prospectus_create",
    ),
    path(
        "job-prospectus/<int:pk>/",
        JobProspectusDetailView.as_view(),
        name="job_prospectus_detail",
    ),
    path(
        "course-all-details/<slug:slug>/",
        CourseAllDetailsView.as_view(),
        name="course-all-details",
    ),
    path(
        "syllabus-details/list-create/<int:syllabus_id>/",
        SyllabusDetailListCreateView.as_view(),
        name="syllabus_detail_list_create",
    ),
    path(
        "syllabus-details/detail/<int:pk>/",
        SyllabusDetailEntryView.as_view(),
        name="syllabus_detail_entry",
    ),
    path(
        "syllabus/<slug:slug>/",
        SyllabusListCreateView.as_view(),
        name="syllabus_list_create",
    ),
    path(
        "college-courses/<slug:slug>/",
        CollegeCourseListView.as_view(),
        name="college-courses",
    ),
    path("compare-courses/", CompareCoursesView.as_view(), name="compare-courses"),
    path(
        "syllabus/<int:syllabus_id>/level/<int:level_no>/",
        SemesterWiseSyllabusView.as_view(),
        name="syllabus-detail",
    ),
    path(
        "home-page-courses/",
        StudentHomePageCoursesView.as_view(),
        name="home-page-courses",
    ),
]

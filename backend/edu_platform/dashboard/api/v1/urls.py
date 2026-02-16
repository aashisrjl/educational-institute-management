from django.urls import path

from edu_platform.dashboard.api.v1.views import (
    AdminDashboardExamApprovalView,
    ApplyRequestScholorshipCount,
    AppVersionAPIView,
    CollegeDashboardView,
    CoursePopularityView,
    DashboardView,
    EntitySearchView,
    RecentRegisteredStudentsView,
    SchoolDashboardView,
    StudentProfileCountView,
)

app_name = "dashboard"

urlpatterns = [
    path("admin-dashboard/", DashboardView.as_view(), name="dashboard"),
    path(
        "college-dashboard/<slug:slug>/",
        CollegeDashboardView.as_view(),
        name="college-dashboard",
    ),
    path(
        "school-dashboard/<slug:slug>/",
        SchoolDashboardView.as_view(),
        name="school-dashboard",
    ),
    path(
        "recent-registered-students/",
        RecentRegisteredStudentsView.as_view(),
        name="recent-registered-students",
    ),
    path("app-version/", AppVersionAPIView.as_view(), name="app-version"),
    path(
        "colleges/<slug:slug>/top-courses/<int:year>/",
        CoursePopularityView.as_view(),
        name="top-three-courses",
    ),
    path(
        "student-profile-count/",
        StudentProfileCountView.as_view(),
        name="student-profile-count",
    ),
    path(
        "apply-request-scholarship-count/<str:entity_type>/<int:entity_id>/",
        ApplyRequestScholorshipCount.as_view(),
        name="apply-request-scholorship-count",
    ),
    path(
        "search-entity/<str:entity_type>/",
        EntitySearchView.as_view(),
        name="search-entity",
    ),
    path(
        "admin-exam-approval/",
        AdminDashboardExamApprovalView.as_view(),
        name="admin-exam-approval",
    ),
]

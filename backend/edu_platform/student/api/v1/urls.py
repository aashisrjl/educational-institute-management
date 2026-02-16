from django.urls import path

from edu_platform.student.api.v1.views import (  # StudentInformationDownloadView,
    DeactivateStudentView,
    EducationLevelCreateListView,
    EducationLevelDetailView,
    StudentAccountStatusUpdateView,
    StudentDetailView,
    StudentListView,
    StudentNameEditView,
    StudentProfileDetailView,
    StudentRegistrationView,
)

app_name = "student"

urlpatterns = [
    path(
        "registration/",
        StudentRegistrationView.as_view(),
        name="student-registration",
    ),
    path(
        "profile/",
        StudentProfileDetailView.as_view(),
        name="student-profile",
    ),
    path(
        "student-list/",
        StudentListView.as_view(),
        name="student-list",
    ),
    path(
        "student-account-status/<int:pk>/",
        StudentAccountStatusUpdateView.as_view(),
        name="student-account-status",
    ),
    path(
        "student-detail-view/<int:pk>/",
        StudentDetailView.as_view(),
        name="student-detail-view",
    ),
    path(
        "education-level/",
        EducationLevelCreateListView.as_view(),
        name="education-level",
    ),
    path(
        "education-level/<int:pk>/",
        EducationLevelDetailView.as_view(),
        name="education-level-detail",
    ),
    path(
        "update-student-name/<int:pk>/",
        StudentNameEditView.as_view(),
        name="update-student-name",
    ),
    path(
        "deactivate-student/",
        DeactivateStudentView.as_view(),
        name="deactivate-student",
    ),
]

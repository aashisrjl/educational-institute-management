from django.urls import path

from edu_platform.exam.api.v1.views import (
    AdmitCardView,
    ExamAttemptAdminViewSet,
    ExamAttemptStudentDetailView,
    ExamAttemptStudentListCreateView,
    ExamCenterDetailView,
    ExamCenterListCreateView,
    ExamDetailView,
    ExamListByAdmissionTestView,
    ExamListByEducationLevelView,
    ExamListCreateView,
    ExamRequestApprovalView,
    ExamRequestBulkApprovalView,
    ExamRequestCreateView,
    ExamRequestDetailView,
    ExamRequestListView,
    ExamRequestUpdateAttemptView,
    ExamStudentListView,
    UpcomingExamsAdminView,
    UpcomingExamsStudentView,
)

app_name = "exam_v1"

urlpatterns = [
    path("exam-center/", ExamCenterListCreateView.as_view(), name="exam-center"),
    path(
        "exam-center/<int:pk>/",
        ExamCenterDetailView.as_view(),
        name="exam-center-detail",
    ),
    path("exams/", ExamListCreateView.as_view(), name="exam-list-create"),
    path("exam-detail/<int:pk>/", ExamDetailView.as_view(), name="exam-detail"),
    path(
        "exam-attempt/", ExamAttemptStudentListCreateView.as_view(), name="exam-attempt"
    ),
    path(
        "exam-attempt-detail/<int:pk>/",
        ExamAttemptStudentDetailView.as_view(),
        name="exam-attempt-retrive",
    ),
    path(
        "exam_attempt/",
        ExamAttemptAdminViewSet.as_view({"get": "list"}),
        name="exam-attempt-list",
    ),
    path(
        "exam_attempt/<int:pk>/",
        ExamAttemptAdminViewSet.as_view(
            {
                "get": "retrieve",
                "put": "update",
                "patch": "partial_update",
                "delete": "destroy",
            }
        ),
        name="exam-attempt-detail-",
    ),
    path(
        "exam-request/<int:exam_id>/",
        ExamRequestListView.as_view(),
        name="exam_request_list",
    ),
    path("exam-request/", ExamRequestCreateView.as_view(), name="exam_request_create"),
    path(
        "exam-request-detail/<int:pk>/",
        ExamRequestDetailView.as_view(),
        name="exam_request_detail",
    ),
    path(
        "exam-request-approve/<int:pk>/",
        ExamRequestApprovalView.as_view(),
        name="exam_request_approve",
    ),
    path(
        "exam-by-education-level/",
        ExamListByEducationLevelView.as_view(),
        name="exam-by-education-level",
    ),
    path(
        "exam-by-admission-test/<int:admission_test>/",
        ExamListByAdmissionTestView.as_view(),
        name="exam-by-admission-test",
    ),
    path(
        "admit-card-generate/<int:exam_id>/",
        AdmitCardView.as_view(),
        name="admit-card-generate",
    ),
    path(
        "attendance/<int:exam_request_id>/",
        ExamRequestUpdateAttemptView.as_view(),
        name="attendance-update",
    ),
    path(
        "upcoming-exams-admin-view/",
        UpcomingExamsAdminView.as_view(),
        name="upcoming-exams-admin-view",
    ),
    path("upcoming-exams/", UpcomingExamsStudentView.as_view(), name="upcoming-exams"),
    path(
        "exam-request-bulk-approve/",
        ExamRequestBulkApprovalView.as_view(),
        name="exam-request-bulk-approve",
    ),
    path(
        "exam-student-list/",
        ExamStudentListView.as_view(),
        name="exam-student-list",
    ),
]

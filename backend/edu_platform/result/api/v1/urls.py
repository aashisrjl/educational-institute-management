from django.urls import path

from edu_platform.result.api.v1.views import (
    AddSectionMarksView,
    AllResultStudentByExamView,
    DisplayPublishedStudentResults,
    DisplayPublishedUnpublishedAdmin,
    ExamQuestionAnswerAttemptListView,
    ExamQuestionAnswerAttemptView,
    ExamRequestResultView,
    ImportMarksView,
    ResultPreview,
    SpecificResultView,
    UpdateSectionResultView,
)

app_name = "result"

urlpatterns = [
    path(
        "exam-question-answer-attempt/",
        ExamQuestionAnswerAttemptView.as_view(),
        name="exam-question-answer-attempt-create",
    ),
    path(
        "exam-question-answer-attempt/<int:exam_id>/",
        ExamQuestionAnswerAttemptListView.as_view(),
        name="exam-question-answer-attempt-list",
    ),
    path(
        "exam-question-answer-attempt/<int:exam_id>/",
        ExamQuestionAnswerAttemptListView.as_view(),
        name="exam-question-answer-attempt-list",
    ),
    path("exam-result/", ExamRequestResultView.as_view(), name="exam-result"),
    path(
        "exam-result-as-per-category/",
        DisplayPublishedUnpublishedAdmin.as_view(),
        name="exam-result-as-per-category",
    ),
    path(
        "exam-results-by-exam/<int:exam_id>/",
        AllResultStudentByExamView.as_view(),
        name="exam-result-by-exam",
    ),
    path("add-exam-result/", AddSectionMarksView.as_view(), name="add-exam-result"),
    path(
        "update-result/<int:id>/",
        UpdateSectionResultView.as_view(),
        name="update-exam-result",
    ),
    path(
        "specific-result/<int:exam_request_id>/",
        SpecificResultView.as_view(),
        name="specific-result-for-students",
    ),
    path(
        "preview-result/<int:exam_id>/<int:question_set_id>/",
        ResultPreview.as_view(),
        name="preview-result-for-students",
    ),
    path("import-marks/<int:exam_id>/", ImportMarksView.as_view(), name="import-marks"),
    path(
        "display-published-results-student",
        DisplayPublishedStudentResults.as_view(),
        name="display-published-results-student",
    ),
]

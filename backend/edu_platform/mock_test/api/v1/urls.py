from django.urls import path

from edu_platform.mock_test.api.v1.views import (
    CheckAnswerView,
    MockTestFilteredQuestionListView,
    MockTestListByEducationLevelView,
    MockTestListCreateAPIView,
    MockTestRetrieveUpdateDestroyAPIView,
    MockTestStudentList,
)

app_name = "mock_test"

urlpatterns = [
    path(
        "mock_tests/", MockTestListCreateAPIView.as_view(), name="mock_test_list_create"
    ),
    path(
        "mock_tests/<int:pk>/",
        MockTestRetrieveUpdateDestroyAPIView.as_view(),
        name="mock_test_detail",
    ),
    path(
        "mock-test-by-education-level/",
        MockTestListByEducationLevelView.as_view(),
        name="mock-test-education-level",
    ),
    path(
        "mock-test-filtered-questions/<int:question_set_id>/<int:section_id>/",
        MockTestFilteredQuestionListView.as_view(),
        name="mock-test-filtered-questions",
    ),
    path(
        "check-answer/<int:question_id>/<int:answer_id>/",
        CheckAnswerView.as_view(),
        name="check-answer-for-mock-test",
    ),
    path(
        "mock-test-student-list/",
        MockTestStudentList.as_view(),
        name="mock-test-student-list",
    ),
]

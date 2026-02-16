from django.urls import path

from edu_platform.assessment.api.v1.views import (
    AdmissionTestWiseSection,
    BookmarkQuestionDeleteView,
    BookmarkQuestionListCreateView,
    FilteredQuestionListView,
    FilterQuestionFromOldQuestionView,
    OldQuestionCreateView,
    OldQuestionListView,
    QuestionDetailView,
    QuestionImageView,
    QuestionListView,
    QuestionSetAsPerAdmissionTestView,
    QuestionSetViewSet,
    QuestionView,
    SectionViewSet,
    TestQuestionSetListView,
    TestSectionListView,
)

app_name = "assessment"

urlpatterns = [
    path(
        "questions/filter/<int:question_set_id>/<int:section_id>/",
        FilteredQuestionListView.as_view(),
        name="filtered-questions",
    ),
    path("question-list/", QuestionListView.as_view(), name="question-list"),
    path("question/", QuestionView.as_view(), name="question-create-list"),
    path("question/<int:pk>/", QuestionDetailView.as_view(), name="question-detail"),
    path(
        "questionsets/",
        QuestionSetViewSet.as_view({"get": "list", "post": "create"}),
        name="questionset-list",
    ),
    path(
        "questionsets/<int:pk>/",
        QuestionSetViewSet.as_view(
            {
                "get": "retrieve",
                "put": "update",
                "patch": "partial_update",
                "delete": "destroy",
            }
        ),
        name="questionset-detail",
    ),
    path(
        "section/",
        SectionViewSet.as_view({"get": "list", "post": "create"}),
        name="section-list",
    ),
    path(
        "section/<int:pk>/",
        SectionViewSet.as_view(
            {
                "get": "retrieve",
                "put": "update",
                "patch": "partial_update",
                "delete": "destroy",
            }
        ),
        name="section-detail",
    ),
    path(
        "question-sets/<int:admission_test_id>/admission-tests/",
        TestQuestionSetListView.as_view(),
        name="admission-test-question-set-list",
    ),
    path(
        "section/<int:admission_test_id>/<int:question_set_id>/admission-tests/",
        TestSectionListView.as_view(),
        name="admission-test-question-set-wise-section-with-question-count",
    ),
    path(
        "section/<int:admission_test_id>/admission-tests/",
        AdmissionTestWiseSection.as_view(),
        name="admission-test-wise-section",
    ),
    path(
        "bookmarks/",
        BookmarkQuestionListCreateView.as_view(),
        name="bookmark_list_create",
    ),
    path(
        "bookmarks/<int:id>/",
        BookmarkQuestionDeleteView.as_view(),
        name="bookmark_delete",
    ),
    path(
        "question/old-question/as-per-section/<int:section_id>/<int:question_set_id>/",
        OldQuestionListView.as_view(),
        name="old-question-list",
    ),
    path(
        "question/old-question/",
        OldQuestionCreateView.as_view(),
        name="old-question-create",
    ),
    path(
        "question/filter-old-question-by-question-text/<int:section_id>/<int:question_set_id>/",
        FilterQuestionFromOldQuestionView.as_view(),
        name="old-question-search-by-question-text",
    ),
    path(
        "questionset/as-per-admission-test/<int:admission_test>/",
        QuestionSetAsPerAdmissionTestView.as_view(),
        name="questionset-as-per-admission-test",
    ),
    path(
        "question/delete-images/<str:delete_name>/<int:id>/",
        QuestionImageView.as_view(),
        name="delete-question-image",
    ),
]

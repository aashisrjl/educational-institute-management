from django.urls import path

from edu_platform.ask_and_answer.api.v1.views import (
    AskAndAnswerByEntityTypeAndIdView,
    AskAndAnswerDetailView,
    AskAndAnswerUpdateAskTextView,
    FAQByEntityTypeAndIdView,
    FAQDetailView,
    LatestAskAndAnswerView,
)

app_name = "ask_and_answer"

urlpatterns = [
    path(
        "faq-detail/<int:pk>/",
        FAQDetailView.as_view(),
        name="faq_detail",
    ),
    path(
        "ask-answers/update-ask-text/<int:pk>/",
        AskAndAnswerUpdateAskTextView.as_view(),
        name="ask-and-answer-update-question",
    ),
    path(
        "ask-answers-detail/<int:pk>/",
        AskAndAnswerDetailView.as_view(),
        name="ask-and-answer-detail",
    ),
    path(
        "ask-answers/<str:entity_type>/<slug:slug>/",
        AskAndAnswerByEntityTypeAndIdView.as_view(),
        name="ask-and-answer-by-entity",
    ),
    path(
        "faq/<str:entity_type>/<slug:slug>/",
        FAQByEntityTypeAndIdView.as_view(),
        name="faq-by-entity",
    ),
    path(
        "latest-ask-answers/<str:entity_type>/<slug:slug>/",
        LatestAskAndAnswerView.as_view(),
        name="lastest-ask-and-answer-by-entity",
    ),
]

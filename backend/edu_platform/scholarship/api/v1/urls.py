from django.urls import path

from edu_platform.scholarship.api.v1.views import (
    ScholarshipDetailView,
    ScholarshipRequestApprovalView,
    ScholarshipRequestByEntityAdminView,
    ScholarshipRequestDeleteView,
    ScholarshipRequestDetailView,
    ScholarshipRequestStudentListCreateView,
    ScholarshipsByEntityView,
)

app_name = "scholarship"

urlpatterns = [
    path(
        "scholarship-detail/<int:pk>/",
        ScholarshipDetailView.as_view(),
        name="scholarship-detail",
    ),
    path(
        "scholarships/<str:entity_type>/<slug:slug>/",
        ScholarshipsByEntityView.as_view(),
        name="scholarships-by-entity",
    ),
    path(
        "scholarship-request-list/<slug:slug>/<str:entity_type>/",
        ScholarshipRequestByEntityAdminView.as_view(),
        name="scholarship-request-list",
    ),
    path(
        "scholarship-request/",
        ScholarshipRequestStudentListCreateView.as_view(),
        name="scholarship-request",
    ),
    path(
        "scholarship-request-cancel/<int:pk>",
        ScholarshipRequestDeleteView.as_view(),
        name="cancel-scholarship-request",
    ),
    path(
        "scholarship-request-detail/<int:pk>/",
        ScholarshipRequestDetailView.as_view(),
        name="scholarship-request-detail",
    ),
    path(
        "scholarship-request-approval/<int:pk>/",
        ScholarshipRequestApprovalView.as_view(),
        name="scholarship-request-approval",
    ),
]

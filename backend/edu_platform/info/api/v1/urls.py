from django.urls import path

from edu_platform.info.api.v1.views import GetInstitutionView

app_name = "info"

urlpatterns = [
    path(
        "get-institution/<str:institution_type>/",
        GetInstitutionView.as_view(),
        name="get-institution",
    ),
]

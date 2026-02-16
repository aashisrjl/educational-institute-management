from django.urls import include, path

app_name = "api_v1"

urlpatterns = [
    path("users/", include("edu_platform.users.api.v1.urls", namespace="users")),
    path("student/", include("edu_platform.student.api.v1.urls", namespace="student")),
    path("exam/", include("edu_platform.exam.api.v1.urls", namespace="exam")),
    path(
        "entrance/", include("edu_platform.entrance.api.v1.urls", namespace="entrance")
    ),
    path("forum/", include("edu_platform.forum.api.v1.urls", namespace="forum")),
    path(
        "assessment/",
        include("edu_platform.assessment.api.v1.urls", namespace="assessment"),
    ),
    path(
        "result/",
        include("edu_platform.result.api.v1.urls", namespace="result"),
    ),
    path(
        "dashboard/",
        include("edu_platform.dashboard.api.v1.urls", namespace="dashboard"),
    ),
    path(
        "mock-test/",
        include(
            "edu_platform.mock_test.api.v1.urls",
            namespace="mock-test",
        ),
    ),
    path(
        "ask-and-answer/",
        include("edu_platform.ask_and_answer.api.v1.urls", namespace="ask_and_answer"),
    ),
    path("college/", include("edu_platform.college.api.v1.urls", namespace="college")),
    path("common/", include("edu_platform.common.api.v1.urls", namespace="common")),
    path("course/", include("edu_platform.course.api.v1.urls", namespace="course")),
    path("gallery/", include("edu_platform.gallery.api.v1.urls", namespace="gallery")),
    path("rating/", include("edu_platform.rating.api.v1.urls", namespace="rating")),
    path(
        "scholarship/",
        include("edu_platform.scholarship.api.v1.urls", namespace="scholarship"),
    ),
    path(
        "university/",
        include("edu_platform.university.api.v1.urls", namespace="university"),
    ),
    path(
        "info/",
        include("edu_platform.info.api.v1.urls", namespace="info"),
    ),
    path(
        "school/",
        include("edu_platform.school.api.v1.urls", namespace="school"),
    ),
    path(
        "notification/",
        include("edu_platform.notification.api.v1.urls", namespace="notification"),
    ),
    path(
        "lms/",
        include("edu_platform.lms.api.v1.urls", namespace="lms"),
    ),
]

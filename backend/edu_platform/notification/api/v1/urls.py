from django.urls import path

from edu_platform.notification.api.v1.views import (  # SendNotificationView,
    DeviceTokenView,
    GetNotificationCount,
    ListSubscriptionsView,
    LogSubscriptionView,
    SendAllNotificationView,
    SubscribeToTopic,
    TestNotification,
    TopicSubscriptionView,
    UnsubscribeFromTopic,
    UserNotificationsView,
)

app_name = "notification"

urlpatterns = [
    path("register-device/", DeviceTokenView.as_view(), name="register-device"),
    # path(
    #     "send-notification/",
    #     SendNotificationView.as_view(),
    #     name="send-notification"
    # ),
    path(
        "user/notifications/",
        UserNotificationsView.as_view(),
        name="user-notifications",
    ),
    path("test-notification/", TestNotification.as_view(), name="test-notification"),
    path(
        "get-notification-count/",
        GetNotificationCount.as_view(),
        name="get-notification-count",
    ),
    path("topic/", TopicSubscriptionView.as_view(), name="topic"),
    path("subscribe/", SubscribeToTopic.as_view(), name="subscribe-to-topic"),
    path("unsubscribe/", UnsubscribeFromTopic.as_view(), name="unsubscribe-from-topic"),
    path("log-subscription/", LogSubscriptionView.as_view(), name="log-subscription"),
    path("subscriptions/", ListSubscriptionsView.as_view(), name="list-subscriptions"),
    path(
        "group-notification/",
        SendAllNotificationView.as_view(),
        name="group-notification",
    ),
]

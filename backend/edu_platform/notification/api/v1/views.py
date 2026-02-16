from datetime import timedelta

from django.db.models import Count, Q
from django.utils import timezone
from drf_spectacular.utils import extend_schema, inline_serializer
from firebase_admin import messaging
from rest_framework import serializers, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.notification.api.v1.serializers import (
    DeviceSerializer,
    NotificationSerializer,
    SubscribeToTopicSerializer,
    SubscriptionLogSerializer,
    TopicSubscriptionSerializer,
)
from edu_platform.notification.models import Notification, SubscriptionLog
from edu_platform.notification.utils import send_firebase_notification_to_topic
from edu_platform.users.mixins import CheckModulePermissionMixin


class DeviceTokenView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="API for creating token",
        description="API for creating token as per user",
        request=DeviceSerializer,
        responses={200: DeviceSerializer},
    )
    def post(self, request):
        serializer = DeviceSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserNotificationsView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        one_day_ago = timezone.now() - timedelta(days=1)
        notifications = Notification.objects.filter(
            Q(created_at__gte=one_day_ago)
            | Q(created_at__lt=one_day_ago, is_seen=False),
            device__user=user,
        ).order_by("-created_at")
        serializer = NotificationSerializer(notifications, many=True)
        self.see_all_notifications()
        return Response(
            {
                "message": "User notifications successfully retrieved.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    def see_all_notifications(self):
        unseen_notifications = Notification.objects.filter(
            device__user=self.request.user, is_seen=False
        )
        unseen_notifications.update(is_seen=True)


class GetNotificationCount(CheckModulePermissionMixin, APIView):
    def get(self, request, *args, **kwargs):
        notification_count = (
            Notification.objects.filter(device__user=request.user, is_seen=False)
            .annotate(device_title_count=Count("id", distinct=True))
            .filter(Q(device_title_count__gt=0))
            .count()
        )
        return Response(
            {
                "message": "Notification count fetched successfully!",
                "data": notification_count,
            },
            status=status.HTTP_200_OK,
        )


class TestNotification(CheckModulePermissionMixin, APIView):
    def get(self, request, *args, **kwargs):
        send_firebase_notification_to_topic(
            topic="test-subscribe",
            title="Send group notification",
            body="Test notification",
        )
        return Response(
            {"message": "Send notification done", "data": []}, status=status.HTTP_200_OK
        )


class TopicSubscriptionView(APIView):
    @extend_schema(
        operation_id="API for creating topic id",
        description="API for creating topic id for users",
        request=TopicSubscriptionSerializer,
        responses={200: TopicSubscriptionSerializer},
    )
    def post(self, request):
        serializer = TopicSubscriptionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Topic created successfully", "data": serializer.data},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class SubscribeToTopic(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API for subscribing to topics",
        description="API for subscribing to topics",
        request=SubscribeToTopicSerializer,
        responses={200: SubscribeToTopicSerializer},
    )
    def post(self, request, format=None):
        serializer = SubscribeToTopicSerializer(data=request.data)
        if serializer.is_valid():
            registration_tokens = serializer.validated_data.get("registration_tokens")
            topics = serializer.validated_data.get("topics")

            if not registration_tokens or not topics:
                return Response(
                    {"error": "registration_tokens and topics are required"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            success_count = 0
            errors = []

            for topic in topics:
                response = messaging.subscribe_to_topic(registration_tokens, topic)
                success_count += response.success_count
                if response.errors:
                    # Convert ErrorInfo objects to a serializable format
                    for error in response.errors:
                        errors.append({"index": error.index, "reason": error.reason})

            if success_count > 0:
                return Response(
                    {
                        "message": f"{success_count} tokens were subscribed successfully",
                        "data": [],
                    },
                    status=status.HTTP_200_OK,
                )
            else:
                return Response(
                    {"error": "Subscription failed", "details": errors},
                    status=status.HTTP_400_BAD_REQUEST,
                )
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UnsubscribeFromTopic(CheckModulePermissionMixin, APIView):
    @extend_schema(
        operation_id="API for unsubscribing from topics",
        description="API for unsubscribing from topics",
        request=SubscribeToTopicSerializer,
        responses={200: SubscribeToTopicSerializer},
    )
    def post(self, request, format=None):
        serializer = SubscribeToTopicSerializer(data=request.data)
        if serializer.is_valid():
            registration_tokens = serializer.validated_data.get("registration_tokens")
            topics = serializer.validated_data.get("topics")

            if not registration_tokens or not topics:
                return Response(
                    {"error": "registration_tokens and topics are required"},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            success_count = 0
            errors = []

            for topic in topics:
                response = messaging.unsubscribe_from_topic(registration_tokens, topic)
                success_count += response.success_count
                if response.errors:
                    # Convert ErrorInfo objects to a serializable format
                    for error in response.errors:
                        errors.append({"index": error.index, "reason": error.reason})

            if success_count > 0:
                return Response(
                    {
                        "message": f"{success_count} tokens were unsubscribed successfully",
                        "data": [],
                    },
                    status=status.HTTP_200_OK,
                )
            else:
                return Response(
                    {"error": "Unsubscription failed", "details": errors},
                    status=status.HTTP_400_BAD_REQUEST,
                )
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LogSubscriptionView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="Log subscription",
        description="Log a subscription to a topic",
        request=SubscriptionLogSerializer,
        responses={200: SubscriptionLogSerializer, 400: "Bad Request"},
    )
    def post(self, request, format=None):
        data = request.data

        serializer = SubscriptionLogSerializer(
            data=data, context={"user": request.user}
        )
        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "message": "Subscription log created successfully!",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ListSubscriptionsView(CheckModulePermissionMixin, APIView):
    permission_classes = [IsAuthenticated]

    @extend_schema(
        operation_id="List user subscriptions",
        description="List all subscriptions for the authenticated user",
        responses={200: SubscriptionLogSerializer(many=True)},
    )
    def get(self, request, format=None):
        user = request.user
        subscriptions = SubscriptionLog.objects.filter(user=user)
        serializer = SubscriptionLogSerializer(subscriptions, many=True)
        return Response(
            {
                "message": "Subscription logs fetched successfully!",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )


class SendAllNotificationView(CheckModulePermissionMixin, APIView):
    permission_classes = []

    @extend_schema(
        operation_id="API for sending custom notification to everyone.",
        description="API for sending custom notification to every user by admin.",
        request=inline_serializer(
            name="InlineFormSerializer",
            fields={
                "title": serializers.CharField(),
                "body": serializers.CharField(),
            },
        ),
        responses={200: SubscriptionLogSerializer(many=True)},
    )
    def post(self, request, *args, **kwargs):
        send_firebase_notification_to_topic(
            topic="test-subscribe",
            title=request.data.get("title"),
            body=request.data.get("body"),
        )
        return Response(
            {"message": "Send notification done", "data": []}, status=status.HTTP_200_OK
        )

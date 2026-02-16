from rest_framework import serializers

from edu_platform.notification.models import (
    Device,
    Notification,
    SubscriptionLog,
    TopicSubscription,
)


class DeviceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Device
        fields = ["id", "user", "token"]


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = [
            "notification_id",
            "title",
            "description",
            "created_at",
            "device",
            "topic",
            "data",
        ]


class TopicSubscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = TopicSubscription
        fields = ["topic_id"]

    def validate(self, obj):
        if TopicSubscription.objects.filter(topic_id=obj.get("topic_id")).exists():
            raise serializers.ValidationError("This topic_id already exists.")

        if TopicSubscription.objects.filter(topic_id=obj.get("token")).exists():
            raise serializers.ValidationError("This token already exists.")
        return obj


class SubscribeToTopicSerializer(serializers.Serializer):
    registration_tokens = serializers.ListField(
        child=serializers.CharField(),
        required=True,
        help_text="List of registration tokens",
    )
    topics = serializers.ListField(
        child=serializers.CharField(),
        required=True,
        help_text="List of topics to subscribe to",
    )


# class SubscriptionLogSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = SubscriptionLog
#         fields = ["topic", "user"]
#         read_only_fields = ["user"]

#     def validate(self, data):
#         user = self.context.get("user")

#         if SubscriptionLog.objects.filter(user=user, topic=data["topic"]).exists():
#             raise serializers.ValidationError(
#                 "You are already subscribed to this topic."
#             )

#         data["user"] = user
#         return data

#     def create(self, validated_data):
#         user = self.context.get("user")
#         validated_data.update({"user": user})
#         TopicSubscription.objects.create(topic_id=validated_data.get("topic"))
#         return SubscriptionLog.objects.create(**validated_data)


class SubscriptionLogSerializer(serializers.ModelSerializer):
    topics = serializers.ListField(
        child=serializers.CharField(max_length=255), write_only=True
    )

    class Meta:
        model = SubscriptionLog
        fields = ["user", "topics", "topic", "created_at"]
        read_only_fields = ["user", "topic"]

    def create(self, validated_data):
        user = self.context.get("user")
        topics = validated_data.pop("topics", [])
        logs = []

        for topic_name in topics:
            log_data = {"user": user, "topic": topic_name}
            TopicSubscription.objects.create(topic_id=topic_name)
            if not SubscriptionLog.objects.filter(user=user, topic=topic_name).exists():
                logs.append(SubscriptionLog.objects.create(**log_data))

        return logs

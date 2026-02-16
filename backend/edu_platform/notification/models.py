import uuid

from django.contrib.auth import get_user_model
from django.db import models

User = get_user_model()


class Device(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="devices")
    token = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.user.email} - {self.token}"

    class Meta:
        unique_together = ("user", "token")


class TopicSubscription(models.Model):
    topic_id = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.topic_id}"


class Notification(models.Model):
    notification_id = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    title = models.CharField(max_length=255)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    device = models.ForeignKey(
        Device,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="device_notifications",
    )
    topic = models.ForeignKey(
        TopicSubscription,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="group_notifications",
    )
    data = models.JSONField(null=True, blank=True)
    is_seen = models.BooleanField(default=False)

    def __str__(self):
        return (
            f"{self.title} - {self.topic.topic_id if self.topic else self.device.token}"
        )


class SubscriptionLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    topic = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.topic}"

    class Meta:
        unique_together = ("user", "topic")

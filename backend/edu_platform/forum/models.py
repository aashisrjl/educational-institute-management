from django.db import models

from edu_platform.core.models import Tags, UserCreatedUpdatedBy
from edu_platform.forum.model_choices import ReportTypeChoices


class Forum(UserCreatedUpdatedBy):
    title = models.CharField(max_length=255, null=True, blank=True)
    tags = models.ManyToManyField(Tags, related_name="forums", blank=True)
    code = models.CharField(unique=True, max_length=10)
    question_text = models.TextField(null=True, blank=True)
    question_image = models.ImageField(null=True, blank=True, upload_to="forum_image/")
    is_locked = models.BooleanField(default=False)
    is_deleted = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    entity_id = models.IntegerField(null=True, blank=True)
    entity_type = models.CharField(max_length=30, null=True, blank=True)

    def __str__(self):
        return f"{self.title} | {self.code}  | {self.question_text}"  # noqa

    @property
    def like_count(self):
        return LikeForum.objects.filter(entity_id=self.id, entity_type="forum").count()


class Comment(UserCreatedUpdatedBy):
    forum = models.ForeignKey(Forum, on_delete=models.CASCADE, related_name="comments")
    parent = models.ForeignKey(
        "self", on_delete=models.CASCADE, related_name="replies", null=True, blank=True
    )
    text_content = models.TextField(null=True, blank=True)
    is_pinned_comment = models.BooleanField(default=False)
    comment_image = models.ImageField(
        null=True, blank=True, upload_to="forum_comment_image/"
    )

    def __str__(self):
        return f"{self.text_content}"

    @property
    def is_reply(self):
        return self.parent is not None

    @property
    def like_count(self):
        return LikeForum.objects.filter(
            entity_id=self.id, entity_type="comment"
        ).count()


class ReportForum(UserCreatedUpdatedBy):
    report_type = models.CharField(
        max_length=25, choices=ReportTypeChoices.choices, default=ReportTypeChoices.SPAM
    )
    reason = models.TextField(null=True, blank=True)
    is_resolved = models.BooleanField(default=False)
    entity_id = models.PositiveIntegerField()
    entity_type = models.CharField(max_length=30)

    class Meta:
        unique_together = ("entity_id", "entity_type", "created_by")


class LikeForum(UserCreatedUpdatedBy):
    entity_id = models.PositiveIntegerField()
    entity_type = models.CharField(max_length=30)

    class Meta:
        unique_together = ("entity_id", "entity_type", "created_by")

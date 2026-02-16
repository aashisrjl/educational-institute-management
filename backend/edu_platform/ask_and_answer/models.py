from django.db import models

from edu_platform.core.models import EntityBase, TimeStampAbstractModel
from edu_platform.users.models import User


class AskAndAnswer(EntityBase, TimeStampAbstractModel):
    """
    Model to represent a question and answer system where users can ask questions
    and other users can provide answers.
    """

    ask_user = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, related_name="askandanswer_user_ask"
    )
    ask_text = models.CharField(max_length=200)
    answer_text = models.TextField(null=True, blank=True)
    answer_user = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="askandanswer_answer_user",
    )

    class Meta:
        verbose_name = "Ask and Answer"
        verbose_name_plural = "Ask and Answers"
        ordering = ["-id"]

    def __str__(self):
        return f"Question by {self.ask_user} - Answer by {self.answer_user}"


class FAQ(EntityBase, TimeStampAbstractModel):
    """
    Model to represent Frequently Asked Questions (FAQ) with associated answers.
    """

    question_text = models.CharField(max_length=200)
    answer_text = models.TextField()

    class Meta:
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"
        ordering = ["-id"]

    def __str__(self):
        return self.question_text

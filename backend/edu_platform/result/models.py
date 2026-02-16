from django.db import models

from edu_platform.core.models import TimeStampAbstractModel
from edu_platform.entrance.models import Section
from edu_platform.exam.models import Exam
from edu_platform.result.model_choices import ResultTypeChoices
from edu_platform.users.models import User


class ExamResult(TimeStampAbstractModel):
    """
    Represents the result of an exam for a user.

    Attributes:
        exam (ForeignKey): The exam for which the result is recorded.
        user (ForeignKey): The user for whom the result is recorded.
        marks (DecimalField): The marks obtained by the user in the exam.
        grade (CharField): The grade obtained by the user in the exam.
        type (CharField): The type of result (auto or manual).
    """

    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    marks = models.DecimalField(max_digits=8, decimal_places=2)
    grade = models.CharField(max_length=10)
    type = models.CharField(
        max_length=10,
        choices=ResultTypeChoices.choices,
        default=ResultTypeChoices.AUTOMATIC,
    )
    total_right_answers = models.IntegerField(default=0)
    total_wrong_answers = models.IntegerField(default=0)
    total_questions_attempted = models.IntegerField(default=0)

    def __str__(self):
        return f"Result for {self.user.email} in {self.exam.name}: Marks - {self.marks}, Grade - {self.grade}"


class SectionResult(TimeStampAbstractModel):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    section = models.ForeignKey(Section, on_delete=models.CASCADE)
    marks = models.DecimalField(max_digits=8, decimal_places=2)
    type = models.CharField(
        max_length=10,
        choices=ResultTypeChoices.choices,
        default=ResultTypeChoices.AUTOMATIC,
    )

    class Meta:
        unique_together = ("user", "exam", "section")

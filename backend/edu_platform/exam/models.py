from django.db import models
from django.utils.translation import gettext_lazy as _

from edu_platform.assessment.models import (
    AdmissionTest,
    AnswerOptions,
    Question,
    QuestionSet,
)
from edu_platform.core.models import TimeStampAbstractModel
from edu_platform.exam.model_choices import ExamRequestStatus, ExamType
from edu_platform.users.models import User


# Represents a physical location where exams are conducted
class ExamCenter(TimeStampAbstractModel):
    """
    Represents a physical location where exams are conducted.

    Attributes:
        name (str): The name of the exam center.
        code (str): A unique code assigned to the exam center.
        address (str): The address of the exam center.
    """

    name = models.CharField(max_length=100)  # Name of the exam center
    code = models.CharField(
        max_length=50, unique=True
    )  # Unique code for the exam center
    address = models.CharField(max_length=100)  # Address of the exam center

    # String representation of the ExamCenter object
    def __str__(self):
        return self.name


# Represents an exam entity
class Exam(TimeStampAbstractModel):
    """
    Represents an exam entity.

    Attributes:
        name (str): The name of the exam.
        date (Date): The date of the exam.
        start_date (Date, optional): The optional start date of the exam.
        end_date (DateTime, optional): The optional end date of the exam.
        admission_test (ForeignKey): The admission test associated with the exam.
        type (str): The type of the exam.
        exam_center (ForeignKey): The exam center where the exam takes place.
        is_real_time_result (bool): Indicates if real-time results are available.
        scheduled_result_time (DateTime): The scheduled time for exam results.
    """

    name = models.CharField(max_length=100)  # Name of the exam
    date = models.DateField(blank=True, null=True)  # Date of the exam
    local_date = models.CharField(
        max_length=20, blank=True, null=True
    )  # Nepali date of the exam
    start_time = models.TimeField(
        null=True, blank=True
    )  # Start date of the exam (optional)
    end_time = models.TimeField(
        null=True, blank=True
    )  # End date of the exam (optional)
    admission_test = models.ForeignKey(  # Admission test associated with the exam
        AdmissionTest, on_delete=models.DO_NOTHING, related_name="admission_test_exam"
    )
    type = models.CharField(  # Type of the exam
        _("ExamType"),
        max_length=2,
        choices=ExamType.choices,
        default=ExamType.ONLINE,
    )
    exam_center = models.ForeignKey(
        ExamCenter, on_delete=models.DO_NOTHING, null=True, blank=True
    )  # Exam center where the exam takes place
    is_real_time_result = models.BooleanField(
        default=True
    )  # Indicates if real-time results are available
    scheduled_result_time = models.DateTimeField(
        null=True, blank=True
    )  # Scheduled time for exam results
    batch_no = models.CharField(max_length=10, default="1")
    is_processed = models.BooleanField(default=False)
    instructions = models.TextField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    # String representation of the Exam object
    def __str__(self):
        return self.name


class ExamSet(TimeStampAbstractModel):
    """
    Represents a set of questions associated with an exam.

    Attributes:
        exam (ForeignKey): The exam associated with the set of questions.
        question_set (ForeignKey): The set of questions associated with the exam.
    """

    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    question_set = models.ForeignKey(QuestionSet, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.exam.name} - {self.question_set.name}"


class ExamRequest(TimeStampAbstractModel):
    """
    Represents a request made by a user for a particular exam.

    Attributes:
        exam (ForeignKey): The exam for which the request is made.
        user (ForeignKey): The user who made the request.
        is_approved (bool): Indicates whether the request is approved.
    """

    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    is_approved = models.CharField(
        _("ExamRequestStatus"),
        max_length=2,
        choices=ExamRequestStatus.choices,
        default=ExamRequestStatus.PENDING,
    )
    has_attempted = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    remarks = models.CharField(max_length=250, null=True, blank=True)

    class Meta:
        unique_together = ("exam", "user")

    def __str__(self):
        return f"{self.user.email}'s request for {self.exam.name}"


class ExamAdmitCard(TimeStampAbstractModel):
    """
    Represents an admit card for a user appearing in an exam.

    Attributes:
        exam (ForeignKey): The exam for which the admit card is issued.
        user (ForeignKey): The user for whom the admit card is issued.
        exam_request (ForeignKey): The exam request of the admit card.
        roll_no (str): The roll number assigned to the user for the exam.
    """

    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    exam_request = models.OneToOneField(
        ExamRequest,
        on_delete=models.SET_NULL,
        related_name="exam_request_exam_admit_card",
        null=True,
        blank=True,
    )
    roll_no = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return f"Admit Card: {self.exam.name} - {self.user.email} (Roll No: {self.roll_no})"


class ExamAttempt(TimeStampAbstractModel):
    """
    Represents an attempt made by a user for an exam.

    Attributes:
        exam (ForeignKey): The exam for which the attempt is made.
        user (ForeignKey): The user who made the attempt.
        start_time (DateTime): The start time of the attempt.
        submission_time (DateTime): The time when the attempt was submitted.
        date (Date): The date of the attempt.
    """

    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    submission_time = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.email}'s attempt for {self.exam.name} on {self.created_at}"


class ExamQuestionAnswerAttempt(TimeStampAbstractModel):
    """
    Represents an attempt made by a user to answer a question in an exam.

    Attributes:
        exam (ForeignKey): The exam for which the attempt is made.
        user (ForeignKey): The user who made the attempt.
        question (ForeignKey): The question attempted by the user.
        answer (ForeignKey): The answer chosen by the user for the question.
        timestamp (DateTime): The time when the attempt was made.
        is_correct (Boolean): Indicates whether the answer chosen by the user is correct.
    """

    exam = models.ForeignKey(Exam, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    answer_option = models.ForeignKey(AnswerOptions, on_delete=models.CASCADE)
    timestamp = models.DateTimeField(auto_now_add=True)
    is_correct = models.BooleanField(null=True, blank=True)

    def __str__(self):
        return f"Attempt by {self.user.email} for {self.exam.name} - Question: {self.question.question_text}"

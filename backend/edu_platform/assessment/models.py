from django.core import exceptions
from django.core.validators import MinValueValidator
from django.db import models

from edu_platform.core.models import TimeStampAbstractModel, UserCreatedUpdatedBy
from edu_platform.entrance.models import AdmissionTest, Section, Subject
from edu_platform.users.models import User


class Question(TimeStampAbstractModel):
    """
    Represents a question in a database with optional hierarchy and multimedia support.

    This model is designed to store questions that can optionally have an image associated with
    them and can be part of a hierarchical structure (parent-child relationships). Questions are
    categorized by subject and section and can carry marks.

    Attributes:
        parent (ForeignKey): Optional self-referential key to allow hierarchical question.
        question_text (TextField): The text of the question, which can be left blank if an image is provided.
        question_image (ImageField): An optional image that can be associated with the question.
        subject (ForeignKey): A reference to the Subject model that categorizes
        the question into a specific academic subject.
        section (ForeignKey): A reference to the Section model categorizing the
        question into a specific academic section.
        marks (DecimalField): The numerical value representing the marks awarded for the correct answer to the question.
        has_child (BooleanField): A flag to indicate if the question has any sub-questions.

    Methods:
        __str__(): Returns a string representation of the question, specifically the question text.
        clean(): Custom validation to ensure that either `question_text` or `question_image` is provided.
    """

    parent = models.ForeignKey(
        "self",
        related_name="parent_question",
        on_delete=models.CASCADE,
        blank=True,
        null=True,
    )
    question_text = models.TextField(blank=True, null=True)
    question_image = models.ImageField(blank=True, null=True)
    subject = models.ForeignKey(
        Subject, on_delete=models.SET_NULL, null=True, related_name="subject_question"
    )
    section = models.ForeignKey(
        Section, on_delete=models.SET_NULL, null=True, related_name="section_question"
    )
    marks = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        null=True,
        blank=True,
        validators=[MinValueValidator(0.01)],
    )
    has_child = models.BooleanField(default=False)
    question_text_latex = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.id}, {str(self.question_text)}"

    def clean(self) -> None:
        super().clean()
        if not self.question_text and not self.question_image:
            raise exceptions.ValidationError(
                "Either question_text or question_image must be set"
            )


class QuestionImages(TimeStampAbstractModel):
    question = models.ForeignKey(
        Question, on_delete=models.CASCADE, related_name="question_question_images"
    )
    image = models.ImageField(upload_to="question")

    def __str__(self) -> str:
        return f"{self.question.id}, {self.question.question_text}"


class AnswerOptions(TimeStampAbstractModel):
    question = models.ForeignKey(
        Question, on_delete=models.CASCADE, related_name="question_answer_options"
    )
    answer_text = models.TextField(null=True, blank=True)
    answer_image = models.ImageField(blank=True, null=True)
    is_correct = models.BooleanField(default=False)
    answer_text_latex = models.TextField(null=True, blank=True)

    def __str__(self):
        return f"Question ID: {self.question.id} Answer Option Id: {self.id}, Answer: {self.answer_text}"


class AnswerOptionsImages(TimeStampAbstractModel):
    answer_option = models.ForeignKey(
        AnswerOptions,
        on_delete=models.CASCADE,
        related_name="answer_option_answer_options_images",
    )
    image = models.ImageField(upload_to="answer_options")

    def __str__(self) -> str:
        return self.answer_option.answer_text


class QuestionSet(TimeStampAbstractModel):
    admission_test = models.ForeignKey(
        AdmissionTest,
        related_name="admission_test_question_set",
        on_delete=models.SET_NULL,
        null=True,
    )
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.name


class QuestionSetQuestion(TimeStampAbstractModel):
    question_set = models.ForeignKey(
        QuestionSet,
        related_name="question_set_question_set_question",
        on_delete=models.CASCADE,
        null=True,
    )
    question = models.ForeignKey(
        Question,
        related_name="question_question_set_question",
        on_delete=models.CASCADE,
        null=True,
    )

    def __str__(self) -> str:
        return f"SET: {self.question_set} Question:{self.question}"


class Solution(UserCreatedUpdatedBy):
    description = models.TextField(blank=True, null=True)
    image = models.ImageField(blank=True, null=True)
    question = models.OneToOneField(
        Question, related_name="question_solution", on_delete=models.CASCADE
    )
    solution_latex = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"ID: {self.id} description: {self.description}"

    def clean(self):
        super().clean()
        if not self.description and not self.image:
            raise exceptions.ValidationError(
                "Either solution description or image must be set."
            )


class SolutionImages(TimeStampAbstractModel):
    solution = models.ForeignKey(
        Solution, on_delete=models.CASCADE, related_name="solution_solution_images"
    )
    image = models.ImageField(upload_to="solution")

    def __str__(self) -> str:
        return self.solution.description


class BookmarkQuestion(TimeStampAbstractModel):
    question = models.ForeignKey(
        Question, on_delete=models.CASCADE, related_name="question_bookmark_question"
    )
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="user_bookmark_question"
    )

    def __str__(self):
        return f"{self.question.id}, {self.question.question_text}"

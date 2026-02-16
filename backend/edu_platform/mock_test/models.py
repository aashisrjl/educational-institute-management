from django.db import models

from edu_platform.assessment.models import AdmissionTest, QuestionSet
from edu_platform.core.models import TimeStampAbstractModel


class MockTest(TimeStampAbstractModel):
    """
    Represents a mock test associated with an admission test.

    Attributes:
        name (str): The name of the mock test.
        admission_test (ForeignKey): The admission test associated with the mock test.
    """

    name = models.CharField(max_length=100)
    admission_test = models.ForeignKey(
        AdmissionTest,
        on_delete=models.DO_NOTHING,
        related_name="mock_test_admission_test",
    )

    def __str__(self):
        return self.name


class MockTestSet(TimeStampAbstractModel):
    """
    Represents a set of questions associated with a mock test.

    Attributes:
        mock_test (ForeignKey): The mock test associated with the set of questions.
        question_set (ForeignKey): The set of questions associated with the mock test.
    """

    mock_test = models.ForeignKey(
        MockTest, on_delete=models.CASCADE, related_name="mock_tests_set_mock_test"
    )
    question_set = models.ForeignKey(
        QuestionSet,
        on_delete=models.CASCADE,
        related_name="mock_tests_set_question_set",
    )

    def __str__(self):
        return f"{self.mock_test.name} - {self.question_set.name}"

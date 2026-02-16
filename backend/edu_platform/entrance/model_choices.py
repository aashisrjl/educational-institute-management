from enum import Enum

from django.db import models


class ServiceTypes(models.TextChoices):
    QUESTIONNAIRE = "1", "Questionnaire"
    FORM = "2", "Form"
    NON_QUESTIONNAIRE = "3", "Non Questionnaire"


class ServiceCode(Enum):
    CMAT_KUMAT = "mat-01"
    IT_TRAINING = "it-01"
    CAREER_COUNSELING = "career-01"
    ABROAD_STUDIES = "abroad-01"

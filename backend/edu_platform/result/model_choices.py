from django.db import models


class ResultTypeChoices(models.TextChoices):
    AUTOMATIC = "au", "Automatic"
    MANUAL = "ma", "Manual"

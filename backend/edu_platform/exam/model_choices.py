from django.db import models


class ExamType(models.TextChoices):
    PHYSICAL = "ph", "Physical"
    ONLINE = "on", "Online"


class ExamRequestStatus(models.TextChoices):
    PENDING = "pe", "Pending"
    APPROVED = "ap", "Approved"
    DECLINED = "de", "Declined"

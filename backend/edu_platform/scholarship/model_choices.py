from django.db import models


# PENDING, APPROVED, REJECTED needs to be made one
class ScholarshipRequestStatus(models.TextChoices):
    APPROVED = "approved", "Approved"
    REJECTED = "rejected", "Rejected"
    PENDING = "pending", "Pending"


# Classification for scholarship and apply request
class Classification(models.TextChoices):
    LEVEL = "level", "Level"
    COURSE = "course", "Course"

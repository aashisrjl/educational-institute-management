from django.core import validators
from django.db import models

from edu_platform.core.models import EntityBase, TimeStampAbstractModel
from edu_platform.scholarship.model_choices import (
    Classification,
    ScholarshipRequestStatus,
)
from edu_platform.users.models import User


class Scholarship(EntityBase, TimeStampAbstractModel):
    """
    Model to represent scholarship details.
    """

    cover_photo = models.ImageField(
        upload_to="scholarship_photos/", blank=True, null=True
    )
    title = models.CharField(max_length=250)
    deadline = models.DateField(null=True, blank=True)
    description = models.TextField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    classification_id = models.IntegerField()
    classification_type = models.CharField(
        max_length=20,
        choices=Classification.choices,
        default=Classification.COURSE,
    )

    class Meta:
        verbose_name = "Scholarship"
        verbose_name_plural = "Scholarships"
        ordering = ["-id"]

    def __str__(self):
        return f"{self.title}"


class ScholarshipRequest(TimeStampAbstractModel):
    """
    Model for scholarship request for college/university
    """

    PHONE_NUMBER_VALIDATOR = validators.RegexValidator(
        regex=r"^(?:\+977[-\s]?)?9[78]\d{8}$",
        message="Incorrect Phone Number format! Phone number must be of format +977-97XXXXXXXX or +977-98XXXXXXXX",
    )
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="scholarshiprequest_user"
    )
    scholarship = models.ForeignKey(
        Scholarship,
        on_delete=models.CASCADE,
        related_name="scholarshiprequest_scholarship",
    )
    parent_name = models.CharField(max_length=250, null=True, blank=True)
    parent_contact = models.CharField(
        max_length=20, validators=[PHONE_NUMBER_VALIDATOR], null=True, blank=True
    )
    status = models.CharField(
        max_length=8,
        choices=ScholarshipRequestStatus.choices,
        default=ScholarshipRequestStatus.PENDING,
    )
    remarks = models.TextField(null=True, blank=True)

    class Meta:
        verbose_name = "Scholarship Request"
        verbose_name_plural = "Scholarship Requests"
        ordering = ["-id"]

    def __str__(self):
        return f"User: {self.user} Scholarship: {self.scholarship.title}"

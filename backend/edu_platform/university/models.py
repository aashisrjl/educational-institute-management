from django.contrib.auth import get_user_model
from django.db import models

from edu_platform.core.models import UserCreatedUpdatedBy

User = get_user_model()


class UniversityDetail(UserCreatedUpdatedBy):
    """
    Model to represent detailed information about a university.
    """

    estd_date = models.DateField()
    logo = models.ImageField(upload_to="university_logos/", blank=True, null=True)
    website_url = models.URLField(null=True, blank=True)
    cover_image = models.ImageField(
        upload_to="university_cover_images/", blank=True, null=True
    )
    view_count = models.BigIntegerField(default=0)

    class Meta:
        verbose_name = "University Detail"
        verbose_name_plural = "University Details"
        ordering = ["-id"]

    def __str__(self):
        return f"{self.estd_date} Details"


class University(UserCreatedUpdatedBy):
    """
    University models
    """

    name = models.CharField(max_length=255, unique=True)
    code = models.CharField(max_length=100, unique=True)
    university_detail = models.OneToOneField(
        UniversityDetail,
        on_delete=models.SET_NULL,
        related_name="university_detail_university",
        null=True,
        blank=True,
    )
    is_featured = models.BooleanField(default=False)
    slug = models.SlugField(null=True, blank=True, unique=True, max_length=255)

    def __str__(self):
        return self.name

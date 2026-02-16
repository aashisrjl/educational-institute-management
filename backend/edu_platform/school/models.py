from django.contrib.auth import get_user_model
from django.db import models

from edu_platform.common.models import District
from edu_platform.core.models import UserCreatedUpdatedBy

User = get_user_model()


class SchoolDetail(UserCreatedUpdatedBy):
    """
    Model to represent detailed information about a school.
    """

    estd_date = models.DateField()
    logo = models.ImageField(upload_to="school_logos/", blank=True, null=True)
    contact_no = models.CharField(max_length=20)
    website_url = models.URLField(null=True, blank=True)
    cover_image = models.ImageField(
        upload_to="school_cover_images/", blank=True, null=True
    )
    view_count = models.BigIntegerField(default=0)
    brochure = models.FileField(null=True, blank=True, upload_to="school_brochure/")
    longitude = models.CharField(max_length=100, null=True, blank=True)
    latitude = models.CharField(max_length=100, null=True, blank=True)

    class Meta:
        verbose_name = "School Detail"
        verbose_name_plural = "School Details"
        ordering = ["-id"]

    def __str__(self):
        return f"{self.estd_date} Details"


class School(UserCreatedUpdatedBy):
    """
    Model for School basic information
    """

    name = models.CharField(max_length=255, unique=True)
    address = models.CharField(max_length=100, null=True, blank=True)
    district = models.ForeignKey(
        District,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="school_district",
    )
    description = models.TextField()
    school_detail = models.OneToOneField(
        SchoolDetail,
        on_delete=models.SET_NULL,
        related_name="school_detail_school",
        null=True,
        blank=True,
    )
    user = models.OneToOneField(
        User,
        on_delete=models.SET_NULL,
        related_name="user_school",
        null=True,
        blank=True,
    )
    is_featured = models.BooleanField(default=False)
    slug = models.SlugField(null=True, blank=True, unique=True)

    def __str__(self):
        return self.name


class Admission(models.Model):
    """
    Model representing the admission requirements for a class.

    Attributes:
        class_name (str): The name of the class.
        GPA (float): The required GPA for admission.
        school (str): The name of the school.
        minimum_subject_grades (str): The minimum grades required in specific subjects.
    """

    class_name = models.CharField(max_length=255)
    GPA = models.FloatField()
    school = models.ForeignKey(
        School, on_delete=models.CASCADE, related_name="school_admission"
    )
    minimum_subject_grades = models.TextField()

    def __str__(self):
        return f"{self.class_name} at {self.school}"

    class Meta:
        verbose_name_plural = "Admissions"


class Program(models.Model):
    """
    Model representing a program.

    Attributes:
        name (str): The name of the program.
        school (ForeignKey): A foreign key linking the program to a specific school.
        description (str): A detailed description of the program.
    """

    name = models.CharField(max_length=255)
    school = models.ForeignKey(
        School, on_delete=models.CASCADE, related_name="programs"
    )
    description = models.TextField()

    def __str__(self):
        return f"{self.name} at {self.school.name}"

    class Meta:
        verbose_name_plural = "Programs"


class SchoolLevel(models.Model):
    level = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.level}"

from django.core import validators
from django.db import models
from django.utils.translation import gettext_lazy as _

from edu_platform.core.models import TimeStampAbstractModel
from edu_platform.student.model_choices import GenderType
from edu_platform.users.models import User


class EducationLevel(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True, null=True, blank=True)

    def __str__(self):
        return self.name


class StudentProfile(TimeStampAbstractModel):
    PHONE_NUMBER_VALIDATOR = validators.RegexValidator(
        regex=r"^(?:\+977[-\s]?)?9[78]\d{8}$",
        message="Incorrect Phone Number format! Phone number must be of format +977-97XXXXXXXX or +977-98XXXXXXXX",
    )

    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="student_profile"
    )
    profile_picture = models.ImageField(
        upload_to="profile_pictures/students/", null=True, blank=True
    )
    first_name = models.CharField(max_length=100)
    middle_name = models.CharField(max_length=100, null=True, blank=True)
    last_name = models.CharField(max_length=100)
    gender = models.CharField(
        _("Gender"), max_length=2, choices=GenderType.choices, blank=True, null=True
    )
    address = models.CharField(max_length=255)
    phone_number = models.CharField(
        max_length=20, validators=[PHONE_NUMBER_VALIDATOR], unique=True
    )
    user_education = models.ForeignKey(
        EducationLevel,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="user_education_level",
    )
    education_level = models.ForeignKey(
        EducationLevel,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="entrance_education_level",
    )
    dob = models.DateField(null=True, blank=True)
    registration_number = models.CharField(max_length=15)
    previous_institution = models.CharField(max_length=100, null=True, blank=True)

    def __str__(self):
        return self.user.email

    @property
    def full_name(self) -> str:
        """
        Build the name string conditionally based on whether middle_name is None and return full name.
        """
        if self.middle_name:
            return f"{self.first_name} {self.middle_name} {self.last_name}"
        else:
            return f"{self.first_name} {self.last_name}"

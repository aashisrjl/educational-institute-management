from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils.translation import gettext_lazy as _

from edu_platform.core.models import TimeStampAbstractModel
from edu_platform.users.managers import CustomUserManager

# from edu_platform.users.model_choices import UserTypes


class Role(models.Model):
    WORKSPACE_CHOICES = [
        ("super_admin", "Super_Admin"),
        ("admin", "Admin"),
        ("college", "College"),
        ("school", "School"),
        ("student", "Student"),
    ]

    name = models.CharField(max_length=255)
    code = models.CharField(max_length=50, unique=True)
    workspace = models.CharField(max_length=50, choices=WORKSPACE_CHOICES)

    def __str__(self):
        return self.name


class Module(models.Model):
    name = models.CharField(max_length=255)
    code = models.CharField(max_length=50, unique=True)
    available_permissions = models.JSONField(default=list)

    def __str__(self):
        return self.name


class RoleModulePermission(models.Model):
    role = models.ForeignKey(Role, on_delete=models.CASCADE)
    module = models.ForeignKey(Module, on_delete=models.CASCADE)
    permissions = models.JSONField(default=list)  # List of granted permissions

    class Meta:
        unique_together = ("role", "module")

    def __str__(self):
        return f"{self.role.name} - {self.module.name} - {self.permissions}"


class User(AbstractUser, TimeStampAbstractModel):
    """Default user for edu_platform app

    This class defines the basic user model for the edu_platform application.
    """

    # type = models.CharField(
    #     _("Type"), max_length=15, choices=UserTypes.choices, blank=True, null=True
    # )
    role = models.ForeignKey(Role, on_delete=models.SET_NULL, null=True, blank=True)
    """type: type field for the user to sepcify the role"""
    email = models.EmailField(_("Email Address"), unique=True)
    """email: email field for the user. It must be unique."""
    email_verified = models.BooleanField(default=False)
    """bool: Boolean field indicate if the email address has been verified or not"""
    notification_last_seen = models.DateTimeField(null=True, blank=True, auto_now=True)
    username = None
    first_name = None  # type: ignore
    last_name = None  # type: ignore

    USERNAME_FIELD = "email"
    """Field that will be used as unique identifier for the user."""

    REQUIRED_FIELDS = []

    objects = CustomUserManager()
    """Custom manager for user model."""

    def __str__(self):
        """
        This method returns a string representation of the user object.
        It returns the email as username is not used

        Returns:
            str: The string representation of the user.
        """
        return self.email

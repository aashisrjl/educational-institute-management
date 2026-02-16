from django.contrib.auth import get_user_model
from django.core import validators
from django.db import models

from edu_platform.common.model_choices import (
    HEADER_CATEGORY,
    HEADER_LIST,
    TYPE_CHOICES,
    ApplyRequestStatus,
    ClaimRequestStatus,
)
from edu_platform.core.models import (
    EntityBase,
    TimeStampAbstractModel,
    UserCreatedUpdatedBy,
)
from edu_platform.scholarship.model_choices import Classification

User = get_user_model()


class Message(EntityBase, UserCreatedUpdatedBy):
    """
    Model for message from principal/coordinator
    """

    message = models.TextField()
    image = models.ImageField(upload_to="message_images/", blank=True, null=True)
    designation = models.CharField(max_length=100)
    message_title = models.CharField(max_length=150)
    message_sub_title = models.CharField(max_length=150, null=True, blank=True)
    message_by = models.CharField(max_length=100)

    class Meta:
        verbose_name = "Message"
        verbose_name_plural = "Messages"
        ordering = ["-id"]  # Orders messages by descending ID (newest first)

    def __str__(self):
        return f"Message {self.id} by {self.designation}"


class Article(EntityBase, UserCreatedUpdatedBy):
    """
    Model for news and article with it's type
    """

    title = models.CharField(max_length=150)
    type = models.CharField(max_length=100, choices=TYPE_CHOICES)
    description = models.TextField()
    images = models.ImageField(upload_to="article_images/", blank=True, null=True)
    date = models.DateTimeField(auto_now_add=True)
    status = models.BooleanField(default=False)

    class Meta:
        verbose_name = "Article"
        verbose_name_plural = "Articles"
        ordering = ["-date"]  # Orders articles by descending date (newest first)

    def __str__(self):
        return self.title


class ClaimRequest(EntityBase, TimeStampAbstractModel):
    """
    Model for claim request of college
    """

    full_name = models.CharField(max_length=255)
    official_email = models.EmailField(max_length=255)
    mobile_no = models.CharField(max_length=20, null=True, blank=True)
    linked_in_url = models.URLField(max_length=255, null=True, blank=True)
    landline_no = models.CharField(max_length=20)
    landline_extension = models.CharField(max_length=10, blank=True, null=True)
    designation = models.CharField(max_length=255)
    status = models.CharField(
        max_length=20,
        choices=ClaimRequestStatus.choices,
        default=ClaimRequestStatus.PENDING,
    )

    class Meta:
        verbose_name = "Claim Request"
        verbose_name_plural = "Claim Requests"
        ordering = ["-id"]  # Orders claim requests by descending ID (newest first)

    def __str__(self):
        return self.full_name


class ContentHeader(models.Model):
    """
    Model for headers of the content page of different institutions
    """

    header_code = models.CharField(max_length=50)
    header_category = models.CharField(max_length=20, choices=HEADER_CATEGORY)

    class Meta:
        unique_together = ("header_code", "header_category")
        verbose_name = "Content Header"
        verbose_name_plural = "Content Headers"
        ordering = ["id"]

    def __str__(self):
        return f"{self.header_code} {self.header_category}"


class SiteTitleContent(EntityBase):
    """
    Model for the title and content of headers in institutions
    """

    site_title = models.TextField(null=True, blank=True)
    site_content = models.TextField(null=True, blank=True)
    header_type = models.CharField(max_length=20, choices=HEADER_LIST)

    class Meta:
        verbose_name = "Site Title and Content"
        verbose_name_plural = "Site Titles and Contents"
        ordering = ["id"]

    def __str__(self):
        return self.site_title


class ApplyRequest(EntityBase, TimeStampAbstractModel):
    """
    Model to represent a request to apply to an entity (college, school, university).
    """

    PHONE_NUMBER_VALIDATOR = validators.RegexValidator(
        regex=r"^(?:\+977[-\s]?)?9[78]\d{8}$",
        message="Incorrect Phone Number format! Phone number must be of format +977-97XXXXXXXX or +977-98XXXXXXXX",
    )

    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="collegeapplyrequest_user"
    )
    classification_id = models.IntegerField()
    classification_type = models.CharField(
        max_length=20,
        choices=Classification.choices,
        default=Classification.COURSE,
    )
    parent_name = models.CharField(max_length=150)
    parent_phone_number = models.CharField(
        max_length=20, validators=[PHONE_NUMBER_VALIDATOR], unique=True
    )
    status = models.CharField(
        max_length=10,
        choices=ApplyRequestStatus.choices,
        default=ApplyRequestStatus.PENDING,
    )
    remarks = models.TextField(null=True, blank=True)

    class Meta:
        verbose_name = "Admission/Apply Request"
        verbose_name_plural = "Admission/Apply Requests"
        ordering = ["-id"]

    def __str__(self):
        return f"Application by {self.user} for {self.classification_type} at {self.entity_type}"


class BaseBookmark(EntityBase):

    """
    Model to record the bookmarks made by the user for the entities like college, course, schools and others
    """

    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="user_bookmark"
    )

    def __str__(self):
        return f"Bookmark by {self.user.email} for {self.entity_type}: {self.entity_id}"


class Province(UserCreatedUpdatedBy):
    """
    Model representing a province.
    """

    name_en = models.CharField(max_length=255)
    """Name of the province in English."""
    name_np = models.CharField(max_length=255, blank=True, null=True)
    """Name of the province in Nepali."""
    province_number = models.IntegerField()
    """Number of the province."""
    province_code = models.CharField(max_length=20, null=True, blank=True)
    """Code of the province."""

    def __str__(self):
        return self.name_en

    class Meta:
        indexes = [
            models.Index(fields=["name_en"]),
            models.Index(fields=["name_np"]),
        ]


class District(UserCreatedUpdatedBy):
    """
    Model representing a district.
    """

    name_en = models.CharField(max_length=255)
    """Name of the district in English."""
    name_np = models.CharField(max_length=255, blank=True, null=True)
    """Name of the district in Nepali."""
    province = models.ForeignKey(
        Province, related_name="province_district", on_delete=models.PROTECT
    )
    """Province to which the district belongs."""

    def __str__(self):
        return self.name_en

    class Meta:
        indexes = [
            models.Index(fields=["name_en"]),
            models.Index(fields=["name_np"]),
        ]

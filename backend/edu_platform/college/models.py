from django.contrib.auth import get_user_model
from django.db import models

from edu_platform.common.models import District
from edu_platform.core.models import UserCreatedUpdatedBy
from edu_platform.course.models import Course, University

User = get_user_model()


class CollegeDetail(UserCreatedUpdatedBy):
    """
    Model to represent detailed information about a college.
    """

    estd_date = models.DateField()
    logo = models.ImageField(upload_to="college_logos/", blank=True, null=True)
    contact_no = models.CharField(max_length=20)
    website_url = models.URLField(null=True, blank=True)
    about_us = models.TextField()
    cover_image = models.ImageField(
        upload_to="college_cover_images/", blank=True, null=True
    )
    view_count = models.BigIntegerField(default=0)
    brochure = models.FileField(null=True, blank=True, upload_to="college_brochure/")
    longitude = models.CharField(max_length=100, null=True, blank=True)
    latitude = models.CharField(max_length=100, null=True, blank=True)

    class Meta:
        verbose_name = "College Detail"
        verbose_name_plural = "College Details"
        ordering = ["-id"]

    def __str__(self):
        return f"{self.estd_date} Details"


class College(UserCreatedUpdatedBy):
    name = models.CharField(max_length=255, unique=True)
    address = models.CharField(max_length=100, null=True, blank=True)
    district = models.ForeignKey(
        District,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="college_district",
    )
    description = models.TextField()
    college_detail = models.OneToOneField(
        CollegeDetail,
        on_delete=models.SET_NULL,
        related_name="college_college_detail",
        null=True,
        blank=True,
    )
    user = models.OneToOneField(
        User,
        on_delete=models.SET_NULL,
        related_name="college_user",
        null=True,
        blank=True,
    )
    is_featured = models.BooleanField(default=False)
    slug = models.SlugField(null=True, blank=True)

    def __str__(self):
        return self.name


class CollegeUniversity(UserCreatedUpdatedBy):
    university = models.ForeignKey(
        University,
        on_delete=models.CASCADE,
        related_name="university_collegeuniversity",
    )
    college = models.ForeignKey(
        College, on_delete=models.CASCADE, related_name="college_collegeuniversity"
    )

    def __str__(self):
        return f"{self.university.name} {self.college.name}"


class CourseCollegeLink(UserCreatedUpdatedBy):
    course = models.ForeignKey(
        Course, on_delete=models.DO_NOTHING, related_name="course_college"
    )
    college = models.ForeignKey(
        College, on_delete=models.DO_NOTHING, related_name="college_course"
    )
    course_fee = models.DecimalField(
        decimal_places=2, max_digits=10, null=True, blank=True
    )

    class Meta:
        unique_together = ("college", "course")

    def __str__(self):
        return f"{self.course.name} {self.college.name}"

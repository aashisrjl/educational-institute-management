from django.db import models

from edu_platform.core.models import TimeStampAbstractModel
from edu_platform.course.model_choices import SYLLABUS_TYPE_CHOICES
from edu_platform.university.models import University


class Course(TimeStampAbstractModel):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50)
    university = models.ForeignKey(University, on_delete=models.DO_NOTHING, null=True)
    description = models.TextField()
    duration = models.DecimalField(decimal_places=1, max_digits=3, default=0.0)
    cover_image = models.ImageField(
        upload_to="course_cover_images/", blank=True, null=True
    )
    course_level = models.CharField(
        null=True,
        blank=True,
        max_length=100,
    )
    examination_type = models.CharField(max_length=100, null=True, blank=True)
    is_deleted = models.BooleanField(default=False)
    view_count = models.BigIntegerField(default=0)
    is_lms = models.BooleanField(default=False)
    slug = models.SlugField(null=True, blank=True, unique=True, max_length=255)

    class Meta:
        unique_together = ("name", "code", "university")

    def __str__(self):
        return self.name


class CourseTitleContent(models.Model):
    """
    Model representing an entry in the knowledge base.

    Attributes:
        title (str): The title of the entry.
        description (str): The detailed description of the entry.
        course_fk (ForeignKey): A foreign key linking the entry to a specific course.
        code (str): A unique code for the entry.
    """

    title = models.CharField(max_length=255)
    description = models.TextField()
    course = models.ForeignKey(
        Course, on_delete=models.CASCADE, related_name="course_coursetitlecontent"
    )
    # it's a code for both criteria and why this course
    code = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.title} ({self.code})"

    class Meta:
        verbose_name_plural = "Course Title and Description For Critera and Why Course"


class JobProspectus(models.Model):
    """
    Model representing a job prospectus.

    Attributes:
        job_name (str): The name of the job.
        course (ForeignKey): A foreign key linking the job prospectus to a specific course.
        description (str): The detailed description of the job.
    """

    job_name = models.CharField(max_length=255)
    course = models.ForeignKey(
        Course, on_delete=models.CASCADE, related_name="course_jobprospecturs"
    )
    description = models.TextField()

    def __str__(self):
        return self.job_name

    class Meta:
        verbose_name_plural = "Job Prospectuses"


class Syllabus(models.Model):
    """
    Model representing a syllabus.

    Attributes:
        total_credit_hours (int): The total credit hours for the syllabus.
        course (ForeignKey): A foreign key linking the syllabus to a specific course.
        type (str): The type of the syllabus (e.g., semester or year).
        total_level_count (int): The total number of levels in the syllabus.
    """

    total_credit_hours = models.DecimalField(max_digits=6, decimal_places=2)
    course = models.OneToOneField(
        Course, on_delete=models.CASCADE, related_name="course_syllabus", unique=True
    )
    type = models.CharField(max_length=10, choices=SYLLABUS_TYPE_CHOICES)
    total_level_count = models.IntegerField()

    def __str__(self):
        return f"Syllabus for {self.course.name} ({self.type})"

    class Meta:
        verbose_name_plural = "Syllabus"


class SyllabusDetail(models.Model):
    """
    Model representing the details of a syllabus.

    Attributes:
        syllabus (ForeignKey): A foreign key linking the detail to a specific syllabus.
        level_no (int): The level number in the syllabus.
        subject_name (str): The name of the subject.
        subject_code (str): The code of the subject.
        credit_hour (int): The credit hours for the subject.
    """

    syllabus = models.ForeignKey(
        Syllabus, on_delete=models.CASCADE, related_name="syllabus_syllabusdetail"
    )
    level_no = models.IntegerField()
    subject_name = models.CharField(max_length=255)
    subject_code = models.CharField(max_length=100)
    credit_hour = models.DecimalField(max_digits=6, decimal_places=2)

    def __str__(self):
        return f"{self.subject_name} (Level {self.level_no})"

    class Meta:
        verbose_name_plural = "Syllabus Details"

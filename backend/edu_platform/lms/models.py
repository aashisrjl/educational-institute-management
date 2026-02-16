import uuid

from django.db import models

from edu_platform.core.models import EntityBase, UserCreatedUpdatedBy
from edu_platform.lms.model_choices import ArtifactChoices


class Note(UserCreatedUpdatedBy, EntityBase):
    """
    A model representing a note related to a specific entity.

    Attributes:
        name (str): The name or title of the note.
        description (str): A detailed description or content of the note.
    """

    name = models.CharField(max_length=255, help_text="The name or title of the note.")
    description = models.TextField(
        help_text="A detailed description or content of the note."
    )
    file = models.FileField(upload_to="note_file")
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} ({self.entity_type})"

    class Meta:
        """
        Meta options for the Note model.
        """

        verbose_name = "Note"
        verbose_name_plural = "Notes"
        ordering = ["-id"]


class Artifacts(UserCreatedUpdatedBy, EntityBase):
    """
    A model represents a artifacts that can store video, audio, file and many more,
    It can be used for the following things:
    a. Questionset Solution
    b. Books
    c. Video of classes
    d. Audio of classes

    Attributes:
        title(str): The title of the artifacts
        file(file): The file user want to upload
        description(str): Description of the artifacts
        type(str): Type of artifacts
    """

    title = models.CharField(max_length=200)
    author = models.CharField(max_length=200, null=True, blank=True)
    file = models.FileField(upload_to="artifact_file", null=True, blank=True)
    url = models.URLField(null=True, blank=True)  # URL field for video or other links
    description = models.TextField(null=True, blank=True)
    type = models.CharField(
        max_length=10, choices=ArtifactChoices.choices, default=ArtifactChoices.BOOK
    )
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.title} ({self.entity_type})"

    class Meta:
        """
        Meta options for the Artifacts model.
        """

        verbose_name = "Artifact"
        verbose_name_plural = "Artifact"
        ordering = ["-id"]


class ExamPattern(UserCreatedUpdatedBy, EntityBase):
    """
    A model representing the exam pattern for a particular section.

    Attributes:
        section_name (str): The name of the exam section.
        number_of_questions (int): The total number of questions in the section.
        maximum_marks (int): The maximum marks that can be obtained in the section.
    """

    section_name = models.CharField(
        max_length=255, help_text="The name of the exam section."
    )
    number_of_questions = models.PositiveIntegerField(
        help_text="The total number of questions in the section."
    )
    maximum_marks = models.PositiveIntegerField(
        help_text="The maximum marks obtainable in the section."
    )
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.section_name} ({self.entity_type})"

    class Meta:
        """
        Meta options for the ExamPattern model.
        """

        verbose_name = "Exam Pattern"
        verbose_name_plural = "Exam Patterns"
        ordering = ["-id"]


class SectionTopics(UserCreatedUpdatedBy):
    """
    A model representing topics within a section syllabus.

    Attributes:
        topic_name (str): The name of the topic.
        section_syllabus (SectionSyllabus): The associated section syllabus.
    """

    topic_name = models.CharField(max_length=255, help_text="The name of the topic.")
    exam_pattern = models.ForeignKey(
        ExamPattern, on_delete=models.CASCADE, related_name="exam_pattern_sectiontopics"
    )
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.topic_name}"

    class Meta:
        """
        Meta options for the SectionTopics model.
        """

        verbose_name = "Section Topic"
        verbose_name_plural = "Section Topics"
        ordering = ["-id"]


class LiveClasses(UserCreatedUpdatedBy, EntityBase):
    """
    A model representing a live class.

    Attributes:
        name (str): The name of the live class.
        course_by (str): The instructor or organization offering the course.
    """

    name = models.CharField(max_length=255, help_text="The name of the live class.")
    course_by = models.CharField(
        max_length=255, help_text="The instructor or organization offering the course."
    )
    description = models.TextField(null=True, blank=True)
    instructor_image = models.ImageField(upload_to="live_class", null=True, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} by {self.course_by}"

    class Meta:
        """
        Meta options for the LiveClasses model.
        """

        verbose_name = "Live Class"
        verbose_name_plural = "Live Classes"
        ordering = ["-id"]


class ClassSchedule(UserCreatedUpdatedBy):
    """
    A model representing the schedule for live classes.

    Attributes:
        live_class (LiveClasses): The associated live class.
        start_time (datetime): The starting time of the class.
        end_time (datetime): The ending time of the class.
    """

    live_class = models.ForeignKey(
        LiveClasses,
        on_delete=models.CASCADE,
        related_name="live_class_class_schedule",
        help_text="The associated live class.",
        null=True,
        blank=True,
    )
    class_url = models.URLField(null=True, blank=True)
    start_time = models.DateTimeField(
        help_text="The starting time of the class.", null=True, blank=True
    )
    end_time = models.DateTimeField(
        help_text="The ending time of the class.", null=True, blank=True
    )
    series_id = models.UUIDField(
        default=uuid.uuid4, editable=False, help_text="Group ID for bulk operations"
    )
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.live_class.name} at {self.start_time.strftime('%Y-%m-%d %H:%M')}"

    class Meta:
        """
        Meta options for the ClassSchedule model.
        """

        verbose_name = "Class Schedule"
        verbose_name_plural = "Class Schedules"
        ordering = ["start_time"]

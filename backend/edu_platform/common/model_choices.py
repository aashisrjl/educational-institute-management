from django.db import models

TYPE_CHOICES = [
    ("news", "News"),
    ("article", "Article"),
]

HEADER_LIST = [
    ("info", "Info"),
    ("course_fees", "Course and Fees"),
    ("gallery", "Gallery"),
    ("scholarship", "Scholarships"),
    ("FAQ", "FAQ"),
    ("QNA", "QNA"),
    ("rating", "Rating"),
    ("article", "News and Articles"),
    ("location", "Location"),
    ("admission", "Admission"),
    ("program", "Program"),
    ("courses", "Courses"),
    ("live_classes", "Live Classes"),
    ("audio_video", "Audio and Video"),
    ("qs_soln", "Question and Solution"),
    ("syllabus", "Syllabus"),
    ("notes", "Notes"),
    ("book", "Books"),
]

HEADER_CATEGORY = [
    ("college", "College"),
    ("university", "University"),
    ("school", "School"),
    ("admission_test", "Admission Test"),
    ("lms_course", "LMS Course"),
]

HEADER_LIST_JSON = [{"key": key, "value": value} for key, value in HEADER_LIST]
HEADER_CATEGORY_JSON = [{"key": key, "value": value} for key, value in HEADER_CATEGORY]


class ClaimRequestStatus(models.TextChoices):
    APPROVED = "approved", "Approved"
    REJECTED = "rejected", "Rejected"
    PENDING = "pending", "Pending"


class ApplyRequestStatus(models.TextChoices):
    APPROVED = "approved", "Approved"
    REJECTED = "rejected", "Rejected"
    PENDING = "pending", "Pending"


class HeaderCategoryEnum:
    """
    This class was created to enable accessing header categories
    for assigning modules while integrating roles and modules.
    """

    COLLEGE = "college", "College"
    UNIVERSITY = "university", "University"
    SCHOOL = "school", "School"
    ADMISSION_TEST = "admissiontest", "Admission Test"
    COURSE = "course", "Course"
    LMS_COURSE = "lmscourse", "LMS Course"

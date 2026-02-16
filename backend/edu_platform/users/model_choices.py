from django.db import models


class UserTypes(models.TextChoices):
    ADMIN = "admin", "Admin"
    STUDENT = "student", "Student"
    COLLEGE = "college", "College"
    UNIVERSITY = "university", "University"
    SCHOOL = "school", "School"


class WorkSpaceChoices(models.TextChoices):
    SUPER_ADMIN = "super_admin", "Super_Admin"
    ADMIN = "admin", "Admin"
    COLLEGE = "college", "College"
    SCHOOL = "school", "School"
    STUDENT = "student", "Student"

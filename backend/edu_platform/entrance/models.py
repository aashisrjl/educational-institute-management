from django.db import models

from edu_platform.core.models import TimeStampAbstractModel
from edu_platform.course.models import Course, University
from edu_platform.student.models import EducationLevel


class AdmissionTest(TimeStampAbstractModel):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)
    description = models.TextField()
    university = models.ForeignKey(University, on_delete=models.DO_NOTHING)
    education_level = models.ForeignKey(
        EducationLevel, on_delete=models.DO_NOTHING, null=True, blank=True
    )
    full_marks = models.DecimalField(max_digits=5, decimal_places=2)
    pass_marks = models.DecimalField(max_digits=5, decimal_places=2)
    is_negative_marking = models.BooleanField(default=False)
    negative_marking_percentage = models.DecimalField(max_digits=5, decimal_places=2)
    is_lms = models.BooleanField(default=False)

    def __str__(self):
        return self.name


# sectionA,aptitude,science
class Section(TimeStampAbstractModel):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)
    description = models.TextField()
    admission_test = models.ForeignKey(AdmissionTest, on_delete=models.DO_NOTHING)

    def __str__(self):
        return self.name


class CourseTest(TimeStampAbstractModel):
    course = models.ForeignKey(
        Course, on_delete=models.SET_NULL, null=True, related_name="course_test"
    )
    test = models.ForeignKey(
        AdmissionTest, on_delete=models.SET_NULL, null=True, related_name="test_course"
    )

    # def __str__(self):
    #     return f"{self.course.name} {self.test.name}"


# Maths, Physics
class Subject(TimeStampAbstractModel):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)
    description = models.TextField()

    def __str__(self):
        return self.name

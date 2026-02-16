from django.contrib import admin

from edu_platform.course.models import (
    Course,
    CourseTitleContent,
    JobProspectus,
    Syllabus,
    SyllabusDetail,
)


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "university", "is_deleted")
    search_fields = ("name", "code", "university__name")
    list_filter = ("university", "is_deleted")
    ordering = ("name",)


@admin.register(CourseTitleContent)
class CourseTitleContentAdmin(admin.ModelAdmin):
    list_display = ("title", "course", "code")
    search_fields = ("title", "course__name", "code")
    list_filter = ("course",)
    ordering = ("title",)


@admin.register(JobProspectus)
class JobProspectusAdmin(admin.ModelAdmin):
    list_display = ("job_name", "course")
    search_fields = ("job_name", "course__name")
    list_filter = ("course",)
    ordering = ("job_name",)


@admin.register(Syllabus)
class SyllabusAdmin(admin.ModelAdmin):
    list_display = ("course", "total_credit_hours", "type", "total_level_count")
    search_fields = ("course__name", "type")
    list_filter = ("course", "type")
    ordering = ("course",)


@admin.register(SyllabusDetail)
class SyllabusDetailAdmin(admin.ModelAdmin):
    list_display = (
        "syllabus",
        "level_no",
        "subject_name",
        "subject_code",
        "credit_hour",
    )
    search_fields = ("syllabus__course__name", "subject_name", "subject_code")
    list_filter = ("syllabus", "level_no")
    ordering = ("syllabus", "level_no", "subject_name")

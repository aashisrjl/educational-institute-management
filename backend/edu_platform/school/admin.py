from django.contrib import admin

from edu_platform.school.models import (
    Admission,
    Program,
    School,
    SchoolDetail,
    SchoolLevel,
)


@admin.register(School)
class SchoolAdmin(admin.ModelAdmin):
    pass


@admin.register(SchoolDetail)
class SchoolDetailAdmin(admin.ModelAdmin):
    pass


@admin.register(Admission)
class AdmissionSchoolAdmin(admin.ModelAdmin):
    list_display = ("class_name", "GPA", "school", "minimum_subject_grades")
    search_fields = ("class_name", "school")
    list_filter = ("school", "GPA")


@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    list_display = ("name", "description", "school")
    search_fields = ("name", "school")
    list_filter = ("school", "name")


admin.site.register(SchoolLevel)

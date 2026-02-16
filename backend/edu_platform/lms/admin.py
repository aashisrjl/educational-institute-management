from django.contrib import admin

from .models import (
    Artifacts,
    ClassSchedule,
    ExamPattern,
    LiveClasses,
    Note,
    SectionTopics,
)


@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    """
    Admin configuration for the Note model.
    """

    list_display = ("name", "entity_type", "entity_id", "created_by", "updated_by")
    search_fields = ("name", "entity_type", "description")
    list_filter = ("entity_type",)
    ordering = ("-id",)


@admin.register(Artifacts)
class ArtifactsAdmin(admin.ModelAdmin):
    """
    Admin configuration for the Artifacts model.
    """

    list_display = ("title", "type", "entity_type", "created_by", "updated_by")
    search_fields = ("title", "description", "type")
    list_filter = ("type", "entity_type")
    ordering = ("-id",)


@admin.register(SectionTopics)
class SectionTopicsAdmin(admin.ModelAdmin):
    """
    Admin configuration for the SectionTopics model.
    """

    list_display = ("topic_name", "created_by", "updated_by")
    search_fields = ("topic_name",)
    ordering = ("-id",)


@admin.register(LiveClasses)
class LiveClassesAdmin(admin.ModelAdmin):
    """
    Admin configuration for the LiveClasses model.
    """

    list_display = (
        "name",
        "course_by",
        "entity_type",
        "entity_id",
        "created_by",
        "updated_by",
    )
    search_fields = ("name", "course_by", "entity_type")
    list_filter = ("entity_type",)
    ordering = ("-id",)


@admin.register(ClassSchedule)
class ClassScheduleAdmin(admin.ModelAdmin):
    """
    Admin configuration for the ClassSchedule model.
    """

    list_display = ("live_class", "start_time", "end_time", "created_by", "updated_by")
    search_fields = ("live_class__name", "start_time", "end_time")
    list_filter = ("live_class",)
    ordering = ("start_time",)


@admin.register(ExamPattern)
class ExamPatternAdmin(admin.ModelAdmin):
    """
    Admin configuration for the ExamPattern model.
    """

    list_display = (
        "section_name",
        "number_of_questions",
        "maximum_marks",
        "entity_type",
        "entity_id",
        "created_by",
        "updated_by",
    )
    search_fields = ("section_name", "entity_type")
    list_filter = ("entity_type",)
    ordering = ("-id",)

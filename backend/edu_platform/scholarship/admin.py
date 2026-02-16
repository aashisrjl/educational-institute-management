from django.contrib import admin

from edu_platform.scholarship.models import Scholarship, ScholarshipRequest


@admin.register(Scholarship)
class ScholarshipAdmin(admin.ModelAdmin):
    list_display = ("title", "cover_photo")
    search_fields = ("title",)
    list_filter = ("title",)
    ordering = ("-id",)


@admin.register(ScholarshipRequest)
class ScholarshipRequestAdmin(admin.ModelAdmin):
    list_display = ("user", "scholarship")
    search_fields = ("user__username", "scholarship__title")
    list_filter = ("scholarship", "user")
    ordering = ("-id",)

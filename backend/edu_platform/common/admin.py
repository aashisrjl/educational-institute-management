from django.contrib import admin

from edu_platform.common.models import (
    ApplyRequest,
    Article,
    BaseBookmark,
    ClaimRequest,
    ContentHeader,
    Message,
    SiteTitleContent,
)

admin.site.register(BaseBookmark)


@admin.register(ContentHeader)
class ContentHeaderAdmin(admin.ModelAdmin):
    list_display = ("id", "header_code", "header_category")
    search_fields = ("header_name",)
    ordering = ("-id",)


@admin.register(SiteTitleContent)
class SiteTitleContentAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "entity_type",
        "entity_id",
        "site_title",
        "site_content",
    )
    search_fields = ("entity_type", "site_title")
    ordering = ("-id",)


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ("id", "designation", "message")
    search_fields = ("designation", "message")
    ordering = ("-id",)


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("title", "type", "description", "date", "entity_id", "entity_type")
    search_fields = ("title", "type", "description")
    list_filter = ("type", "date")
    ordering = ("-date",)


@admin.register(ClaimRequest)
class ClaimRequestAdmin(admin.ModelAdmin):
    list_display = (
        "full_name",
        "official_email",
        "mobile_no",
        "landline_no",
        "designation",
    )
    search_fields = (
        "full_name",
        "official_email",
        "mobile_no",
        "landline_no",
        "designation",
    )
    ordering = ("-id",)


@admin.register(ApplyRequest)
class ApplyRequestAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "classification_id",
        "classification_type",
        "user",
        "parent_name",
        "parent_phone_number",
        "status",
    )
    search_fields = (
        "classification_id",
        "classification_type",
        "user__username",
    )
    list_filter = ("classification_type", "user")
    ordering = ("-id",)

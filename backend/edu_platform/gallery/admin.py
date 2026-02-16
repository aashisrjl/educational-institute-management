from django.contrib import admin

from edu_platform.gallery.models import Gallery


@admin.register(Gallery)
class GalleryAdmin(admin.ModelAdmin):
    list_display = ("title", "description", "image")
    search_fields = ("title", "description")
    ordering = ("-id",)

from django.contrib import admin

from edu_platform.rating.models import UserRating


@admin.register(UserRating)
class UserRatingAdmin(admin.ModelAdmin):
    list_display = ("get_email",)
    search_fields = ("user__email",)
    ordering = ("-id",)

    def get_email(self, obj):
        return obj.user.email

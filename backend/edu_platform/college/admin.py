from django.contrib import admin

from edu_platform.college.models import (
    College,
    CollegeDetail,
    CollegeUniversity,
    CourseCollegeLink,
)


@admin.register(CollegeDetail)
class CollegeDetailAdmin(admin.ModelAdmin):
    list_display = (
        "estd_date",
        "contact_no",
        "website_url",
        "view_count",
    )
    search_fields = ("contact_no", "website_url", "about_us")
    list_filter = ("estd_date",)
    ordering = ("-id",)


admin.site.register(College)
admin.site.register(CourseCollegeLink)
admin.site.register(CollegeUniversity)

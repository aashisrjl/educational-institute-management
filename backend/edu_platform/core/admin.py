from django.contrib import admin

from edu_platform.core.models import AppVersion, Tags

# from edu_platform.users.models import Module, Role

admin.site.register(Tags)
admin.site.register(AppVersion)


# @admin.register(RoleModule)
# class RoleModuleAdmin(admin.ModelAdmin):
#     list_display = ["role", "module", "permissions"]
#     search_fields = ["role__name", "module__name"]
#     list_filter = ["role", "module"]

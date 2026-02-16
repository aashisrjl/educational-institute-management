from django.contrib import admin

from edu_platform.forum.models import Comment, Forum, LikeForum, ReportForum

admin.site.register(Forum)
admin.site.register(Comment)
admin.site.register(ReportForum)
admin.site.register(LikeForum)

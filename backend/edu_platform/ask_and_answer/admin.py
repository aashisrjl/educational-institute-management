from django.contrib import admin

from edu_platform.ask_and_answer.models import FAQ, AskAndAnswer


@admin.register(AskAndAnswer)
class AskAndAnswerAdmin(admin.ModelAdmin):
    list_display = ("ask_user", "ask_text", "answer_user", "answer_text")
    search_fields = (
        "ask_user__username",
        "ask_text",
        "answer_user__username",
        "answer_text",
    )
    list_filter = ("ask_user", "answer_user")
    ordering = ("-id",)


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ("question_text", "answer_text", "created_at", "updated_at")
    search_fields = ("question_text", "answer_text")
    list_filter = ("created_at", "updated_at")
    ordering = ("-id",)

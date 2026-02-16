from django.contrib import admin

from edu_platform.assessment.models import (
    AnswerOptions,
    AnswerOptionsImages,
    BookmarkQuestion,
    Question,
    QuestionImages,
    QuestionSet,
    QuestionSetQuestion,
    Solution,
    SolutionImages,
)

admin.site.register(Question)
admin.site.register(AnswerOptions)
admin.site.register(Solution)
admin.site.register(QuestionSet)
admin.site.register(QuestionSetQuestion)
admin.site.register(AnswerOptionsImages)
admin.site.register(QuestionImages)
admin.site.register(SolutionImages)
admin.site.register(BookmarkQuestion)

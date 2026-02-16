from django.contrib import admin

from edu_platform.exam.models import (
    Exam,
    ExamAttempt,
    ExamCenter,
    ExamQuestionAnswerAttempt,
    ExamRequest,
    ExamSet,
    ExamAdmitCard,
)

admin.site.register(ExamCenter)
admin.site.register(Exam)
admin.site.register(ExamSet)
admin.site.register(ExamAttempt)
admin.site.register(ExamRequest)
admin.site.register(ExamQuestionAnswerAttempt)
admin.site.register(ExamAdmitCard)

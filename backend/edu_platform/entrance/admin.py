from django.contrib import admin

# from edu_platform.entrance.models import Course, CourseInfo, Service, ServiceForm, Subject
from edu_platform.entrance.models import AdmissionTest, CourseTest, Section, Subject

# admin.site.register(Service)
# admin.site.register(ServiceForm)
admin.site.register(Subject)
admin.site.register(Section)
admin.site.register(AdmissionTest)
admin.site.register(CourseTest)

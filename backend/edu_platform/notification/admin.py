from django.contrib import admin

from edu_platform.notification.models import (
    Device,
    Notification,
    SubscriptionLog,
    TopicSubscription,
)

admin.site.register(Device)
admin.site.register(Notification)
admin.site.register(TopicSubscription)
admin.site.register(SubscriptionLog)

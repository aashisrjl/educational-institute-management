import os

from celery import Celery
from celery.schedules import crontab

# set the default Django settings module for the 'celery' program.
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings.local")

app = Celery("edu_platform")


app.conf.beat_schedule = {
    "user_exam_question_answer_check_every_minute": {
        "task": "edu_platform.result.tasks.check_and_process_exam_results",
        "schedule": crontab(minute="*/10"),  # Executes every 10 minute for testing
    },
    "check_and_send_exam_notifications": {
        "task": "edu_platform.notification.tasks.check_and_send_exam_notifications",
        "schedule": crontab(minute="*/1"),
    },
    "check_and_send_result_notifications": {
        "task": "edu_platform.notification.tasks.check_and_send_result_notifications",
        "schedule": crontab(minute="*/1"),
    },
}

# Using a string here means the worker doesn't have to serialize
# the configuration object to child processes.
# - namespace='CELERY' means all celery-related configuration keys
#   should have a `CELERY_` prefix.
app.config_from_object("django.conf:settings", namespace="CELERY")

# Load task modules from all registered Django app configs.
app.autodiscover_tasks()

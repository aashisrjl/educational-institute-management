import logging
from datetime import timedelta

from celery import shared_task
from celery.exceptions import SoftTimeLimitExceeded
from django.db.models import Q
from django.utils import timezone

from config.settings.base import LOGGING
from edu_platform.exam.models import Exam
from edu_platform.notification.utils import send_firebase_notification_to_topic

logging.config.dictConfig(LOGGING)
logger = logging.getLogger("application_log")


@shared_task(
    time_limit=2400,
    autoretry_for=(SoftTimeLimitExceeded,),
    retry_kwargs={"max_retries": 5, "countdown": 300},
)
def check_and_send_exam_notifications():
    now = timezone.now()
    now_local = timezone.localtime(now)

    notification_time_start = now_local + timedelta(minutes=30)
    notification_time_end = now_local + timedelta(minutes=31)
    notification_date = notification_time_start.date()
    notification_start_time = notification_time_start.time()
    notification_end_time = notification_time_end.time()

    exams = Exam.objects.filter(
        Q(date=notification_date)
        & Q(
            start_time__gte=notification_start_time,
            start_time__lt=notification_end_time,
        )
    )
    logger.info("Exam notifications......")
    logger.info(exams)
    for exam in exams:
        topic_id = f"exam_{exam.id}"
        title = "Exam Starting Soon"
        body = f"The exam '{exam.name}' will start in 30 minutes. Please be prepared."
        logger.info(body)
        send_firebase_notification_to_topic(topic_id, title, body)


@shared_task(
    time_limit=2400,
    autoretry_for=(SoftTimeLimitExceeded,),
    retry_kwargs={"max_retries": 5, "countdown": 300},
)
def check_and_send_result_notifications():
    now = timezone.now()
    now_local = timezone.localtime(now)
    result_time_start = now_local
    result_time_end = now_local + timedelta(minutes=1)

    exams = Exam.objects.filter(
        Q(scheduled_result_time__gte=result_time_start)
        & Q(scheduled_result_time__lt=result_time_end)
    )
    logger.info(exams)
    logger.info("Exam result notifications.........................")
    for exam in exams:
        topic_id = f"result_{exam.id}"
        title = "Exam Result Published"
        body = f"The result for the exam '{exam.name}' has been published. Please check your results."
        logger.info(body)
        send_firebase_notification_to_topic(topic_id, title, body)

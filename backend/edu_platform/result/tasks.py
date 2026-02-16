import logging

from celery import shared_task
from celery.exceptions import SoftTimeLimitExceeded
from django.db import transaction
from django.db.models import Q
from django.utils import timezone

from config.settings.base import LOGGING
from edu_platform.exam.models import Exam, ExamQuestionAnswerAttempt
from edu_platform.result.utils import process_exam_results, update_attempts_correctness

logging.config.dictConfig(LOGGING)
logger = logging.getLogger("application_log")


@shared_task(
    time_limit=2400,  # Set time limit to 2400 seconds (40 minutes)
    autoretry_for=(
        SoftTimeLimitExceeded,
    ),  # Automatically retry on SoftTimeLimitExceeded
    retry_kwargs={"max_retries": 5, "countdown": 300},  # Retry settings
)
def check_and_process_exam_results():
    """
    Processes exam results for all exams that have finished but have not been processed yet. This
    function checks for completed exams, updates the correctness of attempts, calculates results,
    and marks exams as processed.

    Parameters:
    None

    Returns:
    None: This function updates the database but does not return any value.

    Description:
    - Retrieves exams that have ended according to the current time and have not yet been processed.
    - For each exam, it ensures the attempts are correct and then processes the results for each user.
    - Finally, marks the exam as processed to prevent future reprocessing.
    """
    current_datetime = timezone.localtime()
    current_date = current_datetime.date()
    current_time = current_datetime.time()

    logger.info("Starting the celery beat task for result")
    finished_exams = Exam.objects.filter(
        Q(date__lt=current_date) | Q(date=current_date, end_time__lte=current_time),
        is_processed=False,
        type="on",
    )
    logger.info(finished_exams)
    with transaction.atomic():
        for exam in finished_exams.select_for_update():
            attempts = ExamQuestionAnswerAttempt.objects.filter(
                exam=exam
            ).select_related("question", "answer_option")
            logger.info(attempts)
            update_attempts_correctness(exam)
            logger.info("update_attempt")
            users = {attempt.user for attempt in attempts}
            for user in users:
                process_exam_results(exam, user)
            logger.info("process_exam_results done..")
            exam.is_processed = True
            exam.save()

import random
import re

from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.utils import timezone

from edu_platform.student.models import StudentProfile
from edu_platform.users.tasks import send_verification_email, send_verification_sms


def generate_registration_number():
    today = timezone.now()
    year = today.strftime("%Y")

    count = StudentProfile.objects.filter(created_at__year=year).count() + 1

    formatted_count = f"{count:06}"

    registration_number = f"{year}{formatted_count}"

    return registration_number


def generate_otp(email, phone_number):
    email = email.strip().lower()
    otp_cache_key = f"{email}-otp"

    existing_otp = cache.get(otp_cache_key)
    if existing_otp:
        cache.delete(otp_cache_key)

    new_otp = str(random.randint(100000, 999999)).strip()
    cache.set(otp_cache_key, new_otp, timeout=300)
    send_verification_sms.delay(phone_number, new_otp)
    send_verification_email.delay(email, new_otp)
    return new_otp


def password_validator(password):
    """
    Validates the password against the given regex pattern.
    """
    pattern = r"^(?=.*[/!@#$%^&*_-])(?=.*[0-9])(?=.*[A-Z])[a-zA-Z0-9/@#$%^&*!_-]{8,}$"
    if not re.match(pattern, password):
        raise ValidationError(
            "Password must be at least 8 characters long, \
including an uppercase letter, a number, and a special character."
        )

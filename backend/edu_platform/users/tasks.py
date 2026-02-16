import json

import requests
from celery import shared_task
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.utils.html import strip_tags

from config.settings.base import (
    AAKASH_SMS_API_TOKEN,
    AAKASH_SMS_API_URL,
    DEFAULT_FROM_EMAIL,
    DEFAULT_SMS_VENDOR,
    SOCIAIR_SMS_API_TOKEN,
    SOCIAIR_SMS_API_URL,
)


@shared_task
def send_verification_email(email: str, otp: str) -> None:
    """
    Send an account activation email with a verification OTP code.

    Args:
        email (str): Recipient's email address.
        otp (str): One-time password for account activation.
    """
    subject = "Activate your account"
    context = {"code": otp}

    try:
        html_content = render_to_string("users/activation_email.html", context)
        text_content = strip_tags(html_content)

        from_email = DEFAULT_FROM_EMAIL
        recipient_list = [email]

        message = EmailMultiAlternatives(
            subject, text_content, from_email, recipient_list
        )
        message.attach_alternative(html_content, "text/html")

        message.send()

    except Exception as e:
        print(f"Error sending email: {str(e)}")


@shared_task
def send_login_credentials(email: str, password: str) -> None:
    """
    Send an email with login credentials.

    Args:
        email (str): Recipient's email address.
        password (str): Password for the account.
    """
    subject = "Login Credentials"
    context = {
        "email": email,
        "password": password,
    }

    try:
        html_content = render_to_string("common/login_credentials.html", context)
        text_content = strip_tags(html_content)

        from_email = DEFAULT_FROM_EMAIL
        recipient_list = [email]

        message = EmailMultiAlternatives(
            subject, text_content, from_email, recipient_list
        )
        message.attach_alternative(html_content, "text/html")

        message.send()

    except Exception as e:
        print(f"Error sending email: {str(e)}")


@shared_task
def send_reset_password_email(email: str, otp: str) -> None:
    """
    Send an email with a one-time password (OTP) to reset the account password.

    Args:
        email (str): Recipient's email address.
        otp (str): One-time password for resetting the account password.
    """
    subject = "Reset your password"
    context = {
        "code": otp,
    }

    try:
        html_content = render_to_string("users/reset_password.html", context)
        text_content = strip_tags(html_content)

        from_email = DEFAULT_FROM_EMAIL
        recipient_list = [email]

        message = EmailMultiAlternatives(
            subject, text_content, from_email, recipient_list
        )
        message.attach_alternative(html_content, "text/html")

        message.send()

    except Exception as e:
        print(f"Error sending email: {str(e)}")


@shared_task
def send_verification_sms(phone_number: str, otp: str) -> None:
    """
    Send an SMS with a verification OTP code for account activation.

    Args:
        phone_number (str): Recipient's phone number.
        otp (str): One-time password for account activation.
    """
    vendor = DEFAULT_SMS_VENDOR

    if vendor == "aakash":
        sms_data = {
            "auth_token": AAKASH_SMS_API_TOKEN,
            "to": phone_number,
            "text": f"Your OTP to activate your account is: {otp}",
        }
        response = requests.post(url=AAKASH_SMS_API_URL, data=sms_data)

        if response.status_code != 200:
            print("Error sending SMS")

    if vendor == "sociair":
        sms_data = {
            "message": f"Your OTP to activate your account is: {otp}",
            "mobile": phone_number,
        }

        headers = {
            "Authorization": f"Bearer {SOCIAIR_SMS_API_TOKEN}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

        response = requests.post(
            url=SOCIAIR_SMS_API_URL, data=json.dumps(sms_data), headers=headers
        )
        if response.status_code != 200:
            print("Error sending SMS")


@shared_task
def send_reset_password_sms(phone_number: str, otp: str) -> None:
    """
    Send an SMS with a one-time password (OTP) to reset the account password.

    Args:
        phone_number (str): Recipient's phone number.
        otp (str): One-time password for resetting the account password.
    """
    vendor = DEFAULT_SMS_VENDOR

    if vendor == "aakash":
        sms_data = {
            "auth_token": AAKASH_SMS_API_TOKEN,
            "to": phone_number,
            "text": f"Your OTP to reset your password is: {otp}",
        }
        response = requests.post(url=AAKASH_SMS_API_URL, data=sms_data)

        if response.status_code != 200:
            print("Error sending SMS")

    if vendor == "sociair":
        sms_data = {
            "message": f"Your OTP to reset your password is: {otp}",
            "mobile": phone_number,
        }

        headers = {
            "Authorization": f"Bearer {SOCIAIR_SMS_API_TOKEN}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        }

        response = requests.post(
            url=SOCIAIR_SMS_API_URL, data=json.dumps(sms_data), headers=headers
        )
        if response.status_code != 200:
            print("Error sending SMS")

from rest_framework import status
from rest_framework.exceptions import APIException


class UnverifiedEmail(APIException):
    status_code = status.HTTP_401_UNAUTHORIZED
    default_detail = "Email not verified."
    default_code = "unverified_email"

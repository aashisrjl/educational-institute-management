import logging
import traceback

from django.conf import settings
from rest_framework import status
from rest_framework.exceptions import ErrorDetail, ValidationError
from rest_framework.response import Response
from rest_framework.views import exception_handler
from rest_framework_simplejwt.exceptions import AuthenticationFailed, InvalidToken


def custom_exception_handler(exc, context):
    """
    A custom exception handler that handles various types of exceptions and returns
    appropriate responses.

    Args:
        exc (Exception): The exception to be handled.
        context (dict): The context dictionary containing metadata about the request.

    Returns:
        Response: A response containing appropriate information about the exception.
    """
    drf_exception = exception_handler(exc, context)
    response = {}

    if drf_exception is not None:
        if isinstance(exc, ValidationError):
            response.update(
                {"message": "Invalid data.", "errors": [flatten(drf_exception.data)]}
            )
        elif isinstance(exc, InvalidToken) or isinstance(exc, AuthenticationFailed):
            # this auth failed error is from simple jwt framework
            response.update(
                {
                    "message": "Invalid token.",
                    "errors": [],
                }
            )
        else:
            response["message"] = str(exc.detail)
            response["errors"] = [{exc.get_codes(): str(exc.detail)}]
        drf_exception.data = response
        return drf_exception

    traceback.print_exc()
    if not settings.DEBUG:
        logger = logging.getLogger("django")
        logger.exception(traceback.print_exc())

    return Response(
        {
            "message": "Internal Server Error.",
            "errors": [],
        },
        status=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )


def flatten(data):
    """
    Flatten a dictionary with nested lists or dictionaries and return a flattened dictionary
    with a specific format that combines all error messages in one level and removes the outer parent key.

    Args:
    data (dict): The dictionary to flatten.

    Returns:
    dict: The flattened dictionary.
    """
    flattened_data = {}

    for key, value in data.items():
        print(f"Key: {key}, Value: {value}")  # Debugging statement
        if isinstance(value, dict):
            # Recursively flatten any nested dictionaries.
            flattened_value = flatten(value)
            for nested_key, nested_value in flattened_value.items():
                flattened_data[nested_key] = nested_value
        elif isinstance(value, list):
            # Flatten any nested lists.
            combined_errors = []
            for item in value:
                print(f"List item: {item}")  # Debugging statement
                if isinstance(item, dict):
                    flattened_item = flatten(item)
                    for nested_key, nested_value in flattened_item.items():
                        # Ensure the key is updated to maintain list context
                        flattened_data[f"{key}.{nested_key}"] = nested_value
                elif isinstance(item, ErrorDetail):
                    # Collect all error messages in a list.
                    combined_errors.append(str(item))
            if combined_errors:
                # If there are collected error messages, join them into a single string.
                flattened_data[key] = " ".join(combined_errors)
        elif isinstance(value, ErrorDetail):
            # If the value is an ErrorDetail object, extract the error message.
            flattened_data[key] = str(value)
        else:
            # If the value is neither a dictionary nor a list, add it directly.
            flattened_data[key] = value

    return flattened_data

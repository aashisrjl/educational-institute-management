from django.http import JsonResponse
from rest_framework import status


def page_not_found(request, exception):
    # this response is returned only when debug is False
    return JsonResponse(
        {
            "success": False,
            "message": "Page not found.",
        },
        status=status.HTTP_404_NOT_FOUND,
    )

import base64
import imghdr
import io
import uuid
from typing import Any

from django.contrib.contenttypes.models import ContentType
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage
from rest_framework import exceptions


def get_or_not_found(qs: Any, **kwargs: Any) -> Any:
    """
    Retrieve a single instance from a queryset or raise a NotFound exception if not found.

    Args:
        qs: Queryset from which to retrieve the instance.
        **kwargs: Lookup parameters to filter the queryset.

    Returns:
        An instance of the model matching the provided parameters.

    Raises:
        NotFound: If no instance matching the parameters is found.
    """
    try:
        return qs.get(**kwargs)
    except qs.model.DoesNotExist:
        raise exceptions.NotFound(f"{qs.model.__name__} instance not found.")


def generate_unique_code(model: Any | None = None) -> str:
    """
    Generate a unique code (hexadecimal string) that is not already present in the specified model.

    Args:
        model: The model class to check for uniqueness.

    Returns:
        A unique hexadecimal string.

    Notes:
        The model should have a field named "code" to check its uniqueness.
    """
    # the model should have a field named "code" to check its uniqueness
    unique_code = uuid.uuid4().hex[:6]
    while model and model.objects.filter(code=unique_code).exists():
        unique_code = uuid.uuid4().hex[:6]
    return unique_code


def pop_or_none(dict_: dict, key: Any) -> Any | None:
    """
    Pop a value from a dictionary based on the given key, or return None if the key is not found.

    Args:
        dict_: The dictionary to pop the value from.
        key: The key to pop the value for.

    Returns:
        The value associated with the given key, or None if the key is not found.
    """
    try:
        return dict_.pop(key)
    except KeyError:
        return None


def decode_base64_image(encode_data: str, path: str, file_name: str = None) -> str:
    """
    Decode a base64-encoded image, save it to storage, and return the file path.

    Args:
        encode_data: Base64-encoded image data with optional prefix.

    Returns:
        The saved file path of the decoded image.

    Raises:
        ValidationError: If the provided data is not a valid image.
    """
    if encode_data is None:
        raise exceptions.ValidationError(
            {"answer_image_base64": ["No image data provided."]}
        )

    # Split the data into the prefix and base64 content
    parts = encode_data.split(",")
    if len(parts) != 2:
        raise exceptions.ValidationError(
            {"answer_image_base64": ["Invalid base64 data format."]}
        )

    # Extract the base64 content
    base64_data = parts[1]

    try:
        image = base64.b64decode(base64_data)
    except ValueError:
        raise exceptions.ValidationError(
            {"answer_image_base64": ["Invalid image file."]}
        )

    image_io = io.BytesIO(image)
    file_format = imghdr.what(image_io)
    if file_format is None:
        file_format = "jpg"

    allowed_extensions = ("png", "jpg", "jpeg", "svg")
    if file_name:
        # Extract the extension from the file name
        file_extension = file_name.split(".")[-1].lower()
        if file_extension not in allowed_extensions:
            raise exceptions.ValidationError(
                {
                    "file_name": [
                        f"Invalid file extension '{file_extension}'. Allowed extensions are: {', '.join(allowed_extensions)}."  # noqa
                    ]
                }
            )
    else:
        file_name = uuid.uuid4().hex[:6] + "." + file_format

    file_path = f"{path}/" + file_name
    file = ContentFile(image, name=file_path)
    saved_file_path = default_storage.save(file_path, file)

    return saved_file_path


def validate_image_size(image: Any, max_size: int) -> None:
    """
    Validate the size of an image file.

    Args:
        image: Image file object.
        max_size: Maximum allowed size in bytes.

    Raises:
        ValidationError: If the image size exceeds the maximum allowed size.
    """
    if image.size > max_size:
        raise exceptions.ValidationError(
            f"The image size is too large. Maximum allowed size is {max_size/(1024 * 1024)} MB."
        )
    return image


def validate_base_64image_size(base64_image: str, max_size_bytes: int) -> None:
    """
    Validate the size of a base64-encoded image.

    Args:
        base64_image: Base64-encoded image data.
        max_size_bytes: Maximum allowed size in bytes.

    Raises:
        ValueError: If the image size exceeds the maximum allowed size.
    """
    image_data = decode_base64_image(base64_image)

    if len(image_data) > max_size_bytes:
        raise ValueError("Image size exceeds the maximum allowed size")


def get_query(entity_model):
    """
    This function gets all the objects from a model.

    Args:
        entity_model is the name of the model for the queryset.

    Returns:
        Returns a queryset according to the entity_model
    """
    qs = entity_model.objects.all()
    return qs


def check_object(attrs):
    """
    This function checks if the given entity type exists.

    Args:
        attrs (dict): attrs is a dictionary containing the serializer's data.

    Raises:
        exceptions.ValidationError: If the entity type does not exist, an error message
        stating the entity does not exists is raised.

    Returns:
        An instance of the model matching the provided parameters.
    """
    get_object = ContentType.objects.filter(model=attrs.get("entity_type"))
    if get_object.exists():
        entity_model_name = get_object.first().model_class()
        object = get_or_not_found(
            get_query(entity_model_name), id=attrs.get("entity_id")
        )
        return object
    raise exceptions.ValidationError({"entity_type": "Entity type does not exist."})

import urllib.parse

from django.contrib.contenttypes.models import ContentType
from django.db.models import Q
from rest_framework import exceptions

from edu_platform.common.api.v1.serializers import SiteTitleContentSerializer
from edu_platform.common.models import SiteTitleContent


def get_site_title(entity_type, entity_id, header_type):
    site_title = SiteTitleContent.objects.filter(
        Q(entity_type=entity_type) & Q(entity_id=entity_id) & Q(header_type=header_type)
    ).first()
    site_title_serializer = SiteTitleContentSerializer(site_title)
    return site_title_serializer


def validate_entities(entity_type, entity_ids):
    """
    Validate multiple entity IDs for a given entity type.

    Args:
        entity_type (str): The type of the entity as a string.
        entity_ids (list): A list of IDs to be validated.

    Returns:
        list: A list of valid entity objects.

    Raises:
        ValidationError: If the entity type does not exist or no valid entities are found.
    """
    try:
        # Fetch the model class based on entity_type
        model_cls = ContentType.objects.get(model=entity_type.lower()).model_class()
    except ContentType.DoesNotExist:
        raise exceptions.ValidationError(
            {"entity_type": "Invalid entity type provided."}
        )

    # Fetch valid entities based on provided IDs
    valid_entities = model_cls.objects.filter(id__in=entity_ids).values_list(
        "id", flat=True
    )

    return valid_entities


def unquote_query_params_data(encoded_entity_id):
    if encoded_entity_id is not None:
        decoded_entity_id = urllib.parse.unquote(encoded_entity_id)
        entity_id_list = [int(id) for id in decoded_entity_id.split(",")]
        return entity_id_list
    else:
        return []

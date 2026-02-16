import random
import string

from django.contrib.contenttypes.models import ContentType
from django.core.cache import cache
from rest_framework.exceptions import ValidationError

from edu_platform.core.utils import get_or_not_found
from edu_platform.users.models import User
from edu_platform.users.tasks import send_login_credentials


def generate_password(email):
    password_cache_key = f"{email}-password"

    existing_password = cache.get(password_cache_key)
    if existing_password:
        cache.delete(password_cache_key)

    # Generate a secure random password
    password_characters = string.ascii_letters + string.digits + string.punctuation
    random_password = "".join(random.choice(password_characters) for i in range(10))

    cache.set(password_cache_key, random_password, timeout=300)
    send_login_credentials.delay(email, random_password)

    return random_password


def create_user(instance, user_type):
    user = User.objects.create(
        email=instance.official_email, email_verified=True, role=user_type
    )
    password = generate_password(instance.official_email)
    user.set_password(password)
    user.save()
    return user


def get_entity_from_slug(entity_type, slug):
    content_types = ContentType.objects.filter(model=entity_type)
    if content_types.exists():
        entity_model = content_types.first().model_class()
        qs = entity_model.objects.all()
        instance = get_or_not_found(qs, slug=slug)
        return instance.id
    raise ValidationError({"entity_type": "Entity type does not exist."})

import base64
import uuid

from django.core.files.base import ContentFile
from rest_framework import serializers


class DyanamicFieldsModelSerializer(serializers.ModelSerializer):
    def __init__(self, *args, **kwargs):
        fields = kwargs.pop("fields", None)
        exclude = kwargs.pop("exclude", None)
        super().__init__(*args, **kwargs)

        if fields is not None:
            allowed = set(fields)
            existing = set(self.fields)
            for field_name in existing - allowed:
                self.fields.pop(field_name)

        if exclude is not None:
            exclude = set(exclude)
            for field_name in exclude:
                self.fields.pop(field_name)


class Base64ImageField(serializers.ImageField):
    def to_internal_value(self, data):
        if isinstance(data, str) and data.startswith("data:image"):
            # base64 encoded image - decode

            format, imgstr = data.split(";base64,")  # format ~= data:image/X,

            ext = format.split("/")[-1]  # guess file extension

            id = uuid.uuid4()

            data = ContentFile(base64.b64decode(imgstr), name=id.urn[9:] + "." + ext)

        return super().to_internal_value(data)

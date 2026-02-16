from rest_framework import serializers

from edu_platform.core.utils import check_object, decode_base64_image
from edu_platform.gallery.models import Gallery


class GallerySerializer(serializers.ModelSerializer):
    base64_image = serializers.CharField(required=True, write_only=True)
    image = serializers.ImageField(read_only=True)
    file_name = serializers.CharField(write_only=True, required=False, max_length=255)

    class Meta:
        model = Gallery
        fields = [
            "id",
            "image",
            "title",
            "description",
            "entity_id",
            "entity_type",
            "base64_image",
            "file_name",
        ]
        read_only_fields = [
            "id",
            "entity_id",
            "entity_type",
        ]

    def validate_base64_image(self, attrs):
        decoded_image = decode_base64_image(
            attrs, "gallery_images", file_name=self.initial_data.get("file_name", None)
        )
        attrs = decoded_image
        return attrs

    def validate(self, attrs):
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)
        return attrs

    def create(self, validated_data):
        if "file_name" in validated_data:
            validated_data.pop("file_name")
        base64_image = validated_data.pop("base64_image")
        gallery = Gallery.objects.create(
            entity_id=self.context.get("entity_id"),
            entity_type=self.context.get("entity_type"),
            image=base64_image,
            **validated_data,
        )
        gallery.save()
        return gallery

    def update(self, instance, validated_data):
        if "file_name" in validated_data:
            validated_data.pop("file_name")
        if "base64_image" in validated_data:
            base64_image = validated_data.pop("base64_image")
            validated_data.update({"image": base64_image})
        return super().update(instance, validated_data)

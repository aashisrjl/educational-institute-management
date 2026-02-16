from rest_framework import serializers

from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import check_object
from edu_platform.rating.models import UserRating
from edu_platform.student.models import StudentProfile


class UserRatingSerializer(serializers.ModelSerializer):
    user_profile_picture = serializers.ImageField(
        source="user.student_profile.profile_picture", read_only=True
    )
    full_name = serializers.SerializerMethodField()
    average_rating = serializers.ReadOnlyField()
    entity_id = serializers.SlugField(required=True)

    class Meta:
        model = UserRating
        fields = [
            "id",
            "academic_rating",
            "social_life",
            "infrastructure",
            "accommodation",
            "placement",
            "faculty",
            "entity_id",
            "entity_type",
            "full_name",
            "user_profile_picture",
            "average_rating",
        ]

        read_only_fields = ["full_name", "user_profile_picture"]

    def validate(self, attrs):
        if "entity_type" and "entity_id" in attrs:
            entity_type = attrs.get("entity_type")
            slug = attrs.get("entity_id")
            entity_id = get_entity_from_slug(entity_type, slug)
            attrs.update({"entity_id": entity_id})
            check_object(attrs)
        else:
            raise serializers.ValidationError(
                "Entity type and id both must be provided."
            )

        if (
            attrs.get("academic_rating", 0) > 5
            or attrs.get("social_life", 0) > 5
            or attrs.get("infrastructure", 0) > 5
            or attrs.get("accommodation", 0) > 5
            or attrs.get("placement", 0) > 5
            or attrs.get("faculty", 0) > 5
        ):
            raise serializers.ValidationError("Value more than 5 not allowed")

        if (
            attrs.get("academic_rating", 0) < 0
            or attrs.get("social_life", 0) < 0
            or attrs.get("infrastructure", 0) < 0
            or attrs.get("accommodation", 0) < 0
            or attrs.get("placement", 0) < 0
            or attrs.get("faculty", 0) < 0
        ):
            raise serializers.ValidationError("Value less than 1 not allowed")

        return attrs

    def get_full_name(self, obj):
        try:
            obj.user.student_profile
        except StudentProfile.DoesNotExist:
            full_name = ""
            return full_name

        first_name = obj.user.student_profile.first_name
        middle_name = obj.user.student_profile.middle_name
        last_name = obj.user.student_profile.last_name

        if middle_name:
            full_name = f"{first_name} {middle_name} {last_name}"
        else:
            full_name = f"{first_name} {last_name}"

        return full_name

    def create(self, validated_data):
        user = self.context.get("user")
        entity_id = validated_data.get("entity_id")
        entity_type = validated_data.get("entity_type")
        # Update fields if the rating exists
        user_rating, created = UserRating.objects.update_or_create(
            entity_id=entity_id,
            entity_type=entity_type,
            user=user,
            defaults=validated_data,
        )
        self.context["created"] = created
        return user_rating

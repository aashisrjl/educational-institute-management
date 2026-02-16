from django.utils.text import slugify
from rest_framework import serializers

from edu_platform.core.utils import decode_base64_image
from edu_platform.rating.models import UserRating
from edu_platform.university.models import University, UniversityDetail


class UniversityDetailSerializer(serializers.ModelSerializer):
    logo = serializers.ImageField(read_only=True)
    base64_logo = serializers.CharField(write_only=True, required=False)
    cover_image = serializers.ImageField(read_only=True)
    base64_cover_image = serializers.CharField(write_only=True, required=False)
    logo_name = serializers.CharField(write_only=True, required=False, max_length=255)
    cover_image_name = serializers.CharField(
        write_only=True, required=False, max_length=255
    )

    class Meta:
        model = UniversityDetail
        fields = [
            "estd_date",
            "logo",
            "base64_logo",
            "website_url",
            "cover_image",
            "base64_cover_image",
            "view_count",
            "logo_name",
            "cover_image_name",
        ]
        extra_kwargs = {"view_count": {"read_only": True}}

    decoded_images = {}

    def validate(self, attrs):
        """
        This validate method decodes the base64 image and stores the
        decoded images in the decoded_images dictionary. This was done due to
        the validate method being called twice so the base64 image gets decoded
        twice which resulted in an error. The validate method is called twice
        as UniversityDetailSerializer is used as a nested serializer for UniversitySerializer.
        """

        cover_image_name = attrs.pop("cover_image_name", None)
        logo_name = attrs.pop("logo_name", None)

        if "base64_logo" in attrs:
            attrs["logo"] = decode_base64_image(
                attrs.pop("base64_logo"), "university_logos", file_name=logo_name
            )
            # adding the decoded image to the decoded_images dictionary
            self.decoded_images.update({"logo": attrs["logo"]})
        if "base64_cover_image" in attrs:
            attrs["cover_image"] = decode_base64_image(
                attrs.pop("base64_cover_image"),
                "university_cover_images",
                file_name=cover_image_name,
            )
            # adding the decoded image to the decoded_images dictionary
            self.decoded_images.update({"cover_image": attrs["cover_image"]})
        return super().validate(attrs)

    def create(self, validated_data):
        # adding the decoded_images dictionary to validated_data
        validated_data.update(
            {
                "logo": self.decoded_images.get("logo"),
                "cover_image": self.decoded_images.get("cover_image"),
            }
        )
        UniversityDetailSerializer.decoded_images.clear()
        return super().create(validated_data)

    def update(self, instance, validated_data):
        # adding the decoded_images dictionary to validated_data
        if self.decoded_images.get("logo"):
            logo = self.decoded_images.get("logo")
        else:
            logo = instance.logo

        if self.decoded_images.get("cover_image"):
            cover_image = self.decoded_images.get("cover_image")
        else:
            cover_image = instance.cover_image

        validated_data.update(
            {
                "logo": logo,
                "cover_image": cover_image,
            }
        )
        UniversityDetailSerializer.decoded_images.clear()
        return super().update(instance, validated_data)

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        if representation["estd_date"]:
            representation["estd_date"] = str(instance.estd_date.year)
        return representation


class UniversitySerializer(serializers.ModelSerializer):
    university_detail = UniversityDetailSerializer(required=False)
    courses = serializers.SerializerMethodField()
    rating = serializers.SerializerMethodField()

    class Meta:
        model = University
        fields = [
            "id",
            "name",
            "code",
            "university_detail",
            "is_featured",
            "courses",
            "slug",
            "rating",
        ]
        read_only_fields = ["slug"]

    def get_courses(self, obj):
        return obj.course_set.values_list("name", flat=True)

    def get_rating(self, obj):
        overall_rating = UserRating.overall_average("university", obj.id)
        return overall_rating

    def validate(self, attrs):
        request_method = self.context.get("method")
        university_name_qs = University.objects.filter(
            name__iexact=attrs.get("name")
        ).exists()
        if request_method == "PATCH":
            if self.instance.name != attrs.get("name") and university_name_qs:
                raise serializers.ValidationError(
                    "A university with this name already exists."
                )
        else:
            if university_name_qs:
                raise serializers.ValidationError(
                    "A university with this name already exists."
                )
        return attrs

    def create(self, validated_data):
        university_detail_data = validated_data.pop("university_detail")
        university_detail = UniversityDetail.objects.create(**university_detail_data)
        university = University.objects.create(
            university_detail=university_detail, **validated_data
        )

        # Creating university slug after a university instance has been created
        university_slug = slugify(university.name)
        university.slug = university_slug
        university.save()

        return university

    def update(self, instance, validated_data):
        university_detail_data = validated_data.pop("university_detail", None)

        # Updating university slug if the name is updated
        if "name" in validated_data:
            university_name = validated_data.get("name")
            instance.slug = slugify(university_name)
            instance.save()

        if university_detail_data:
            if instance.university_detail:
                for attr, value in university_detail_data.items():
                    setattr(instance.university_detail, attr, value)
                instance.university_detail.save()
            else:
                university_detail = UniversityDetail.objects.create(
                    **university_detail_data
                )
                instance.university_detail = university_detail

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()
        return instance


class UniversityAllDetailSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    name = serializers.CharField(read_only=True, max_length=100)
    estd_date = serializers.DateField()
    logo = serializers.ImageField(required=False, source="university_detail.logo")
    website_url = serializers.URLField(required=False)
    cover_image = serializers.ImageField(
        required=False, source="university_detail.cover_image"
    )
    view_count = serializers.IntegerField(required=False)
    slug = serializers.SlugField(read_only=True)

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        overall_average = self.context.get("overall_average")
        bookmark_id = self.context.get("bookmark_id")
        if representation["estd_date"]:
            representation["estd_date"] = str(instance.estd_date.year)
        representation.update(
            {"overall_average": overall_average, "bookmark_id": bookmark_id}
        )
        return representation


class InstituitionFilterSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    slug = serializers.SlugField()
    count = serializers.IntegerField()

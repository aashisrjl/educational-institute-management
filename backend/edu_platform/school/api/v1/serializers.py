from django.core.validators import FileExtensionValidator
from django.utils.text import slugify
from rest_framework import serializers

from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import decode_base64_image, get_or_not_found
from edu_platform.rating.models import UserRating
from edu_platform.school.models import (
    Admission,
    Program,
    School,
    SchoolDetail,
    SchoolLevel,
)


class ProgramSerializer(serializers.ModelSerializer):
    school = serializers.SlugField()

    class Meta:
        model = Program
        fields = ["id", "name", "school", "description"]

    def validate_school(self, value):
        school_id = get_entity_from_slug(entity_type="school", slug=value)
        qs = School.objects.all()
        school = get_or_not_found(qs, id=school_id)
        return school

    def create(self, validated_data):
        return super().create(validated_data)


class AdmissionSerializer(serializers.ModelSerializer):
    school = serializers.SlugField()

    class Meta:
        model = Admission
        fields = [
            "id",
            "class_name",
            "GPA",
            "school",
            "minimum_subject_grades",
        ]

    def validate_school(self, value):
        school_id = get_entity_from_slug(entity_type="school", slug=value)
        qs = School.objects.all()
        school = get_or_not_found(qs, id=school_id)
        return school

    def create(self, validated_data):
        return super().create(validated_data)


class SchoolDetailSerializer(serializers.ModelSerializer):
    brochure = serializers.FileField(
        validators=[FileExtensionValidator(allowed_extensions=["pdf"])], required=False
    )
    logo = serializers.ImageField(read_only=True)
    base64_logo = serializers.CharField(write_only=True, required=False)
    cover_image = serializers.ImageField(read_only=True)
    base64_cover_image = serializers.CharField(write_only=True, required=False)
    logo_name = serializers.CharField(write_only=True, required=False, max_length=255)
    cover_image_name = serializers.CharField(
        write_only=True, required=False, max_length=255
    )

    class Meta:
        model = SchoolDetail
        fields = [
            "estd_date",
            "logo",
            "base64_logo",
            "contact_no",
            "website_url",
            "cover_image",
            "base64_cover_image",
            "view_count",
            "brochure",
            "longitude",
            "latitude",
            "logo_name",
            "cover_image_name",
        ]

        extra_kwargs = {"view_count": {"read_only": True}}

    # dictionary that stores decoded images
    decoded_images = {}

    def validate(self, attrs):
        """
        This validate method decodes the base64 image and stores the
        decoded images in the decoded_images dictionary. This was done due to
        the validate method being called twice so the base64 image gets decoded
        twice which resulted in an error. The validate method is called twice
        as SchoolDetailSerializer is used as a nested serializer for SchoolSerializer.
        """

        cover_image_name = attrs.pop("cover_image_name", None)
        logo_name = attrs.pop("logo_name", None)

        if "base64_logo" in attrs:
            attrs["logo"] = decode_base64_image(
                attrs.pop("base64_logo"), "school_logos", file_name=logo_name
            )
            # adding the decoded image to the decoded_images dictionary
            self.decoded_images.update({"logo": attrs["logo"]})
        if "base64_cover_image" in attrs:
            attrs["cover_image"] = decode_base64_image(
                attrs.pop("base64_cover_image"),
                "school_cover_images",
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
        SchoolDetailSerializer.decoded_images.clear()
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
        SchoolDetailSerializer.decoded_images.clear()
        return super().update(instance, validated_data)

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        if representation["estd_date"]:
            representation["estd_date"] = str(instance.estd_date.year)
        return representation


class SchoolSerializer(serializers.ModelSerializer):
    school_detail = SchoolDetailSerializer(required=False)
    programs = serializers.SerializerMethodField()
    district_name = serializers.CharField(read_only=True, source="district.name_en")
    province = serializers.IntegerField(read_only=True, source="district.province.id")
    province_name = serializers.CharField(
        read_only=True, source="district.province.name_en"
    )
    rating = serializers.SerializerMethodField()

    class Meta:
        model = School
        fields = [
            "id",
            "name",
            "address",
            "district",
            "district_name",
            "province",
            "province_name",
            "description",
            "school_detail",
            "is_featured",
            "programs",
            "slug",
            "rating",
        ]
        read_only_fields = ["slug"]

    def get_programs(self, obj):
        return obj.programs.values_list("name", flat=True)

    def get_rating(self, obj):
        overall_rating = UserRating.overall_average("school", obj.id)
        return overall_rating

    def create(self, validated_data):
        school_detail_data = validated_data.pop("school_detail")
        school_detail = SchoolDetail.objects.create(**school_detail_data)
        school = School.objects.create(school_detail=school_detail, **validated_data)

        # Creating school slug after a school instance has been created
        school_slug = slugify(school.name)
        school.slug = school_slug
        school.save()

        return school

    def update(self, instance, validated_data):
        school_detail_data = validated_data.pop("school_detail", None)

        # Updating college slug if the name is updated
        if "name" in validated_data:
            school_name = validated_data.get("name")
            instance.slug = slugify(school_name)
            instance.save()

        if school_detail_data:
            if instance.school_detail:
                for attr, value in school_detail_data.items():
                    setattr(instance.school_detail, attr, value)
                instance.school_detail.save()
            else:
                school_detail = SchoolDetail.objects.create(**school_detail_data)
                instance.school_detail = school_detail

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()
        return instance


class SchoolAllDetailSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    name = serializers.CharField(read_only=True, max_length=100)
    address = serializers.CharField(max_length=100)
    description = serializers.CharField(max_length=200)
    estd_date = serializers.DateField()
    logo = serializers.ImageField(required=False, source="school_detail.logo")
    contact_no = serializers.CharField(max_length=20)
    website_url = serializers.URLField(required=False)
    rating = serializers.DecimalField(max_digits=3, decimal_places=2, required=False)
    cover_image = serializers.ImageField(
        required=False, source="school_detail.cover_image"
    )
    view_count = serializers.IntegerField(required=False)
    brochure = serializers.FileField(required=False)
    longitude = serializers.CharField(max_length=100, required=False)
    latitude = serializers.CharField(max_length=100, required=False)
    slug = serializers.SlugField(read_only=True)
    district_name = serializers.SerializerMethodField()
    province_name = serializers.SerializerMethodField()

    def get_district_name(self, obj):
        if obj.district:
            return obj.district.name_en
        return None

    def get_province_name(self, obj):
        if obj.district:
            return obj.district.province.name_en
        return None

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        overall_average = self.context.get("overall_average")
        bookmark_id = self.context.get("bookmark_id")
        is_claimed = self.context.get("is_claimed")
        district_name = None
        province_name = None
        if representation["estd_date"]:
            representation["estd_date"] = str(instance.estd_date.year)
        if instance.district:
            district_name = instance.district.name_en
            province_name = instance.district.province.name_en
        representation.update(
            {
                "overall_average": overall_average,
                "bookmark_id": bookmark_id,
                "is_claimed": is_claimed,
                "district_name": district_name,
                "province_name": province_name,
            }
        )
        return representation


class SchoolLevelSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="level")

    class Meta:
        model = SchoolLevel
        fields = ["id", "name"]


class SchoolLocationSerializer(serializers.Serializer):
    latitude = serializers.CharField(
        required=True, max_length=100, source="school_detail.latitude"
    )
    longitude = serializers.CharField(
        required=True, max_length=100, source="school_detail.longitude"
    )

    def update(self, instance, validated_data):
        school_detail = validated_data.get("school_detail")
        instance.school_detail.latitude = school_detail.get("latitude")
        instance.school_detail.longitude = school_detail.get("longitude")
        instance.school_detail.save()
        return instance

from django.core.validators import FileExtensionValidator
from django.db import transaction
from django.db.utils import DataError
from django.shortcuts import get_object_or_404
from django.utils.text import slugify
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from edu_platform.college.models import (
    College,
    CollegeDetail,
    CollegeUniversity,
    CourseCollegeLink,
    University,
)
from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import decode_base64_image
from edu_platform.info.api.v1.serializers import GetCollegeSerializer
from edu_platform.rating.models import UserRating


class CollegeAllDetailSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    name = serializers.CharField(read_only=True, max_length=100)
    address = serializers.CharField(max_length=100)
    description = serializers.CharField(max_length=200)
    estd_date = serializers.DateField()
    logo = serializers.ImageField(required=False, source="college_detail.logo")
    contact_no = serializers.CharField(max_length=20)
    website_url = serializers.URLField(required=False)
    cover_image = serializers.ImageField(
        required=False, source="college_detail.cover_image"
    )
    view_count = serializers.IntegerField(required=False)
    brochure = serializers.FileField(required=False)
    slug = serializers.SlugField(required=False)
    longitude = serializers.CharField(max_length=100, required=False)
    latitude = serializers.CharField(max_length=100, required=False)

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        bookmark_id = self.context.get("bookmark_id")
        overall_average = self.context.get("overall_average")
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


class CollegeDetailModelSerializer(serializers.ModelSerializer):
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
        model = CollegeDetail
        fields = [
            "estd_date",
            "logo",
            "base64_logo",
            "contact_no",
            "website_url",
            "about_us",
            "cover_image",
            "base64_cover_image",
            "view_count",
            "brochure",
            "latitude",
            "longitude",
            "logo_name",
            "cover_image_name",
        ]

    # dictionary that stores decoded images
    decoded_images = {}

    def validate(self, attrs):
        """
        This validate method decodes the base64 image and stores the
        decoded images in the decoded_images dictionary. This was done due to
        the validate method being called twice so the base64 image gets decoded
        twice which resulted in an error. The validate method is called twice
        as CollegeDetailModelSerializer is used as a nested serializer for CollegeSerializer.
        """

        cover_image_name = attrs.pop("cover_image_name", None)
        logo_name = attrs.pop("logo_name", None)

        if "base64_logo" in attrs:
            attrs["logo"] = decode_base64_image(
                attrs.pop("base64_logo"), "college_logos", file_name=logo_name
            )
            # adding the decoded image to the decoded_images dictionary
            self.decoded_images.update({"logo": attrs["logo"]})
        if "base64_cover_image" in attrs:
            attrs["cover_image"] = decode_base64_image(
                attrs.pop("base64_cover_image"),
                "college_cover_images",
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
        CollegeDetailModelSerializer.decoded_images.clear()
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
        CollegeDetailModelSerializer.decoded_images.clear()
        return super().update(instance, validated_data)

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        if representation["estd_date"]:
            representation["estd_date"] = str(instance.estd_date.year)
        return representation


class CollegeUniversitySerializer(serializers.ModelSerializer):
    class Meta:
        model = CollegeUniversity
        fields = ["university", "college"]


class UniversityModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = University
        fields = ["id", "name"]


class CollegeSerializer(serializers.ModelSerializer):
    # Used for creating an object in the CollegeUniversity model
    university = serializers.ListField(
        child=serializers.IntegerField(required=False), required=True, write_only=True
    )
    college_detail = CollegeDetailModelSerializer(required=False)
    # Used to display the university's id and name of
    universities = serializers.SerializerMethodField(read_only=True)
    courses = serializers.SerializerMethodField(read_only=True)
    district_name = serializers.CharField(read_only=True, source="district.name_en")
    province = serializers.IntegerField(read_only=True, source="district.province.id")
    province_name = serializers.CharField(
        read_only=True, source="district.province.name_en"
    )
    rating = serializers.SerializerMethodField()

    class Meta:
        model = College
        fields = [
            "id",
            "name",
            "address",
            "district",
            "province",
            "district_name",
            "province_name",
            "description",
            "college_detail",
            "university",
            "universities",
            "is_featured",
            "courses",
            "slug",
            "rating",
        ]
        read_only_fields = ["slug"]

    def get_courses(self, obj):
        return obj.college_course.values_list("course__name", flat=True)

    def get_rating(self, obj):
        overall_rating = UserRating.overall_average("college", obj.id)
        return overall_rating

    def validate_university(self, attrs):
        universities = University.objects.filter(id__in=attrs)
        if len(universities) != len(attrs):
            raise ValidationError("University not found.")
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        college_detail_data = validated_data.pop("college_detail", None)
        university_data = validated_data.pop("university")
        created_by = self.context.get("user")

        if college_detail_data:
            college_detail_serializer = CollegeDetailModelSerializer(
                data=college_detail_data, context={"user": created_by}
            )
            college_detail_serializer.is_valid(raise_exception=True)
            college_detail = college_detail_serializer.save()
            validated_data["college_detail"] = college_detail

        college = super().create(validated_data)

        # Creating college slug after a college instance has been created
        # college_slug_with_id = college.name + " " + str(college.id)
        college_slug = slugify(college.name)
        college.slug = college_slug
        college.save()

        college_universities = [
            {"university": university, "college": college.id, "created_by": created_by}
            for university in university_data
        ]

        college_university_serializer = CollegeUniversitySerializer(
            data=college_universities, many=True
        )
        college_university_serializer.is_valid(raise_exception=True)
        college_university_serializer.save()
        return college

    def update(self, instance, validated_data):
        college_detail_data = validated_data.pop("college_detail", None)

        # Updating college slug if the name is updated
        if "name" in validated_data:
            college_name = validated_data.get("name")
            # college_slug_with_id = college_name + " " + str(instance.id)
            instance.slug = slugify(college_name)
            instance.save()

        if college_detail_data:
            college_detail_serializer = CollegeDetailModelSerializer(
                instance.college_detail, data=college_detail_data, partial=True
            )
            college_detail_serializer.is_valid(raise_exception=True)
            college_detail_serializer.save()
        if validated_data.get("university"):
            universities_data = validated_data.pop("university")
            # deleting CollegeUniversity instances which is not present in the universities_data list
            CollegeUniversity.objects.filter(college=instance).exclude(
                university_id__in=universities_data
            ).delete()
            for university_data in universities_data:
                university_data = CollegeUniversity.objects.update_or_create(
                    university=University.objects.get(id=university_data),
                    college=instance,
                )
        return super().update(instance, validated_data)

    def get_universities(self, obj):
        universities = (
            University.objects.prefetch_related("university_collegeuniversity")
            .filter(university_collegeuniversity__college=obj)
            .values("id", "name")
        )
        univsersity_data = UniversityModelSerializer(universities, many=True).data
        return univsersity_data


class CourseCollegeLinkSerializer(serializers.ModelSerializer):
    college_name = serializers.CharField(source="college.name", read_only=True)
    course_name = serializers.CharField(source="course.name", read_only=True)
    course_description = serializers.CharField(
        source="course.description", read_only=True
    )
    slug = serializers.SlugField(write_only=True)
    college_slug = serializers.SlugField(source="college.slug", read_only=True)
    course_slug = serializers.SlugField(source="course.slug", read_only=True)

    class Meta:
        model = CourseCollegeLink
        fields = [
            "id",
            "course_name",
            "course_description",
            "course_fee",
            "college",
            "college_name",
            "slug",
            "course",
            "college_slug",
            "course_slug",
        ]
        read_only_fields = ["college"]

    def validate_course_fee(self, attrs):
        if len(str(attrs)) > 10:
            raise ValidationError(
                {"message": "Course fee cannot exceed 8 digits", "data": []}
            )
        return attrs

    def validate(self, data):
        if "slug" in data:
            slug = data.pop("slug")
            college_id = get_entity_from_slug(entity_type="college", slug=slug)
            college = get_object_or_404(College, id=college_id)
            data.update({"college": college})
        return data

    def create(self, validated_data):
        course = validated_data.get("course")
        college = validated_data.get("college")
        if CourseCollegeLink.objects.filter(course=course, college=college).exists():
            raise ValidationError(
                {"message": "Fee already exists for the chosen course.", "data": []}
            )
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if "course_fee" in validated_data:
            try:
                instance.course_fee = validated_data.get("course_fee")
            except DataError:
                raise ValidationError("Course fee cannot exceed 8 digits")
        instance = super().update(instance, validated_data)
        return instance


class CompareCollegesSerializer(serializers.Serializer):
    college = GetCollegeSerializer()
    courses = CourseCollegeLinkSerializer(many=True)

    class Meta:
        fields = ["college", "courses"]

    def to_representation(self, instance):
        college_data = GetCollegeSerializer(instance).data
        courses_data = CourseCollegeLink.objects.filter(college=instance)
        courses_serialized = CourseCollegeLinkSerializer(courses_data, many=True).data

        return {"college": college_data, "courses": courses_serialized}


class CollegeLocationSerializer(serializers.Serializer):
    latitude = serializers.CharField(
        required=True, max_length=100, source="college_detail.latitude"
    )
    longitude = serializers.CharField(
        required=True, max_length=100, source="college_detail.longitude"
    )

    def update(self, instance, validated_data):
        college_detail_data = validated_data.get("college_detail")
        instance.college_detail.latitude = college_detail_data.get("latitude")
        instance.college_detail.longitude = college_detail_data.get("longitude")
        instance.college_detail.save()
        return instance

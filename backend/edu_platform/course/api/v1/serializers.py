from django.shortcuts import get_object_or_404
from django.utils.text import slugify
from rest_framework import serializers

from edu_platform.college.api.v1.serializers import CourseCollegeLinkSerializer
from edu_platform.college.models import CourseCollegeLink
from edu_platform.common.models import BaseBookmark
from edu_platform.core.utils import decode_base64_image, get_or_not_found
from edu_platform.course.models import (
    Course,
    CourseTitleContent,
    JobProspectus,
    Syllabus,
    SyllabusDetail,
)
from edu_platform.student.models import EducationLevel


class CourseSerializer(serializers.ModelSerializer):
    university_name = serializers.CharField(
        source="university.name", allow_null=True, allow_blank=True, read_only=True
    )
    cover_image = serializers.ImageField(read_only=True)
    base64_cover_image = serializers.CharField(required=False, write_only=True)
    bookmark_id = serializers.SerializerMethodField()
    cover_image_name = serializers.CharField(
        write_only=True, required=False, max_length=255
    )
    course_level_name = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            "id",
            "name",
            "code",
            "university",
            "duration",
            "course_level",
            "course_level_name",
            "examination_type",
            "cover_image",
            "base64_cover_image",
            "university_name",
            "description",
            "is_deleted",
            "view_count",
            "bookmark_id",
            "is_lms",
            "slug",
            "cover_image_name",
        ]
        read_only_fields = ["slug"]

    def validate_base64_cover_image(self, attrs):
        decoded_image = decode_base64_image(
            attrs,
            "course_cover_images",
            file_name=self.initial_data.get("cover_image_name", None),
        )
        attrs = decoded_image
        return attrs

    def get_bookmark_id(self, obj):
        user = self.context.get("user", None)
        if user and user.is_authenticated:
            bookmark = BaseBookmark.objects.filter(
                user=user, entity_type="course", entity_id=obj.id
            ).first()
            if bookmark:
                return bookmark.id
        return None

    def get_course_level_name(self, obj):
        edu_level = EducationLevel.objects.filter(id=obj.course_level)
        if edu_level:
            return edu_level.first().name
        return None

    def create(self, validated_data):
        validated_data.pop("cover_image_name", None)
        base64_cover_image = validated_data.pop("base64_cover_image")
        course = Course.objects.create(
            cover_image=base64_cover_image,
            **validated_data,
        )
        course_slug = slugify(
            course.name + " " + course.code + " " + course.university.name
        )
        course.slug = course_slug
        course.save()
        return course

    def update(self, instance, validated_data):
        validated_data.pop("cover_image_name", None)
        course_name = instance.name
        course_code = instance.code
        course_university = instance.university

        if "name" in validated_data:
            course_name = validated_data.get("name")
        if "code" in validated_data:
            course_code = validated_data.get("code")
        if "university" in validated_data:
            course_university = validated_data.get("university")

        if "name" or "code" or "university":
            course_slug = slugify(f"{course_name} {course_code} {course_university}")
            instance.slug = course_slug
            instance.save()

        if "base64_cover_image" in validated_data:
            base64_cover_image = validated_data.pop("base64_cover_image")
            validated_data.update({"cover_image": base64_cover_image})
        return super().update(instance, validated_data)


class CourseTitleContentSerializer(serializers.ModelSerializer):
    course_details = CourseSerializer(
        source="course_coursetitlecontent", read_only=True
    )

    class Meta:
        model = CourseTitleContent
        fields = ["id", "title", "description", "course", "code", "course_details"]
        read_only_fields = ["course", "code"]


class JobProspectusSerializer(serializers.ModelSerializer):
    course_details = CourseSerializer(
        source="course_coursetitlecontent", read_only=True
    )
    course = serializers.SlugField(write_only=True)

    class Meta:
        model = JobProspectus
        fields = ["id", "job_name", "course", "description", "course_details"]
        write_only_fields = ["course"]

    def validate_course(self, data):
        course_qs = Course.objects.all()
        course = get_or_not_found(course_qs, slug=data)
        return course


class SyllabusSerializer(serializers.ModelSerializer):
    course_slug = serializers.SlugField(write_only=True)

    class Meta:
        model = Syllabus
        fields = [
            "id",
            "total_credit_hours",
            "course",
            "course_slug",
            "type",
            "total_level_count",
        ]
        read_only_fields = ["course"]

    def validate_total_credit_hours(self, value):
        if value < 1:
            raise serializers.ValidationError(
                "Total credit hours cannot be less than 1"
            )
        return value

    def validate(self, data):
        if "course_slug" in data:
            course_slug = data.pop("course_slug")
            course = get_object_or_404(Course, slug=course_slug)
            data.update({"course": course})
        return data


class SyllabusDetailSerializer(serializers.ModelSerializer):
    syllabus_data = SyllabusSerializer(read_only=True, source="syllabus")

    class Meta:
        model = SyllabusDetail
        fields = [
            "id",
            "syllabus",
            "level_no",
            "subject_name",
            "subject_code",
            "credit_hour",
            "syllabus_data",
        ]

    def validate_subject_code(self, value):
        syllabus_detail = self.context.get("syllabus_detail")
        if (
            SyllabusDetail.objects.filter(subject_code=value).exists()
            and syllabus_detail.subject_code != value
        ):
            raise serializers.ValidationError(
                "A subject code for this syllabus detail already exists."
            )
        return value

    def validate_credit_hour(self, value):
        if value < 1:
            raise serializers.ValidationError("Credit hours cannot be less than 1")
        return value


class CompareCourseDetailsSerializer(serializers.Serializer):
    course = CourseSerializer()
    syllabuses = SyllabusSerializer(many=True)
    job_prospectus = JobProspectusSerializer(many=True)

    class Meta:
        fields = ["course", "syllabuses", "job_prospectus"]

    def to_representation(self, instance):
        course_data = CourseSerializer(instance).data
        syllabuses_data = Syllabus.objects.filter(course=instance)
        syllabuses_serialized = SyllabusSerializer(syllabuses_data, many=True).data

        job_prospectus_data = JobProspectus.objects.filter(course=instance)
        job_prospectus_serialized = JobProspectusSerializer(
            job_prospectus_data, many=True
        ).data

        colleges_data = CourseCollegeLink.objects.filter(course=instance)
        colleges_serialized = CourseCollegeLinkSerializer(colleges_data, many=True).data

        return {
            "course": course_data,
            "syllabuses": syllabuses_serialized,
            "job_prospectuses": job_prospectus_serialized,
            "colleges": colleges_serialized,
        }

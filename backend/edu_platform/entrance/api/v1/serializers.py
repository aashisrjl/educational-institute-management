from django.db import transaction
from rest_framework import serializers

from edu_platform.core.utils import get_or_not_found
from edu_platform.course.models import Course, University
from edu_platform.entrance.models import AdmissionTest, CourseTest


class AdmissionTestSerializer(serializers.ModelSerializer):
    course_id = serializers.ListField(
        child=serializers.IntegerField(), write_only=True, required=True
    )
    course_name = serializers.SerializerMethodField()

    class Meta:
        model = AdmissionTest
        fields = [
            "id",
            "name",
            "code",
            "description",
            "university",
            "education_level",
            "full_marks",
            "pass_marks",
            "is_negative_marking",
            "negative_marking_percentage",
            "course_id",
            "course_name",
            "is_lms",
        ]

    def get_course_name(self, instance):
        course_tests = getattr(
            instance, "_prefetched_course_tests", instance.test_course.all()
        )
        return [ct.course.name for ct in course_tests if ct.course]

    def to_representation(self, instance):
        data = super().to_representation(instance)
        course_tests = getattr(
            instance, "_prefetched_course_tests", instance.test_course.all()
        )
        data["course_id"] = [ct.course.id for ct in course_tests if ct.course]
        return data

    def validate(self, data):
        pass_marks = data.get("pass_marks")
        full_marks = data.get("full_marks")
        negative_marking_percentage = data.get("negative_marking_percentage")

        if pass_marks and full_marks:
            if pass_marks is not None and pass_marks < 0:
                raise serializers.ValidationError("Pass marks cannot be negative.")

            if full_marks is not None and full_marks < 0:
                raise serializers.ValidationError("Full marks cannot be negative.")

            if full_marks < pass_marks:
                raise serializers.ValidationError(
                    "Pass marks cannot exceed full marks."
                )

            if negative_marking_percentage is not None and (
                negative_marking_percentage < 0 or negative_marking_percentage > 100
            ):
                raise serializers.ValidationError(
                    "Negative marking percentage must be between 0 and 100."
                )

            if full_marks < pass_marks:
                raise serializers.ValidationError(
                    "Pass marks cannot exceed full marks."
                )

            if full_marks < 1:
                raise serializers.ValidationError("Full marks must be greater than 0.")
        return data

    @transaction.atomic
    def create(self, validated_data):
        course_ids = validated_data.pop("course_id", None)
        instance = super().create(validated_data)
        if course_ids:
            course_test_obj = []
            for course_id in course_ids:
                course = get_or_not_found(Course.objects.all(), id=course_id)
                course_test_obj.append(CourseTest(course=course, test=instance))
            CourseTest.objects.bulk_create(course_test_obj)
        return instance

    @transaction.atomic
    def update(self, instance, validated_data):
        course_ids = validated_data.pop("course_id", None)
        instance = super().update(instance, validated_data)
        if course_ids:
            CourseTest.objects.filter(test=instance).exclude(
                course__in=course_ids
            ).delete()
            for course_id in course_ids:
                course = get_or_not_found(Course.objects.all(), id=course_id)
                CourseTest.objects.get_or_create(course=course, test=instance)
        return instance


class UniversityAdminSerializer(serializers.ModelSerializer):
    admission_tests = AdmissionTestSerializer(
        many=True, read_only=True, source="admissiontest_set"
    )

    class Meta:
        model = University
        fields = ["id", "name", "code", "admission_tests", "is_featured"]


class UniversitySerializer(serializers.ModelSerializer):
    admission_tests = serializers.SerializerMethodField()

    class Meta:
        model = University
        fields = ["id", "name", "code", "admission_tests", "is_featured"]

    def get_admission_tests(self, obj):
        education_level = self.context["user_education_level"]
        admission_tests = obj.admissiontest_set.filter(education_level=education_level)
        serializer = AdmissionTestSerializer(admission_tests, many=True)
        return serializer.data

import os
import uuid

from django.contrib.auth import get_user_model
from rest_framework import serializers

from edu_platform.core.serializers import DyanamicFieldsModelSerializer
from edu_platform.core.utils import validate_image_size
from edu_platform.course.models import Course
from edu_platform.student.models import EducationLevel, StudentProfile
from edu_platform.users.api.v1.serializers import UserRegisterSerializer
from edu_platform.users.utils import generate_otp, generate_registration_number

User = get_user_model()


class StudentRegistrationSerializer(serializers.ModelSerializer):
    user = UserRegisterSerializer()

    class Meta:
        model = StudentProfile
        fields = (
            "user",
            "first_name",
            "middle_name",
            "last_name",
            "gender",
            "address",
            "education_level",
            "user_education",
            "phone_number",
            "dob",
            "previous_institution",
        )

    def create(self, validated_data):
        user_data = validated_data.pop("user")
        phone_number = validated_data.get("phone_number")
        user_serializer = UserRegisterSerializer(data=user_data)
        user_serializer.is_valid(raise_exception=True)
        registration_number = generate_registration_number()
        user = user_serializer.save()
        student = super().create(
            {**validated_data, "user": user, "registration_number": registration_number}
        )
        generate_otp(user.email, phone_number)
        return student


class StudentProfileSerializer(DyanamicFieldsModelSerializer):
    email = serializers.SerializerMethodField("get_user_email")
    user = serializers.SerializerMethodField("get_user")
    active = serializers.SerializerMethodField("get_active_flag")

    class Meta:
        model = StudentProfile
        fields = [
            "id",
            "user",
            "email",
            "first_name",
            "middle_name",
            "last_name",
            "full_name",
            "gender",
            "address",
            "profile_picture",
            "education_level",
            "user_education",
            "dob",
            "phone_number",
            "registration_number",
            "created_at",
            "active",
            "previous_institution",
        ]

        extra_kwargs = {
            "full_name": {"read_only": True},
            "registration_number": {"read_only": True},
        }

    def get_user_email(self, instance):
        return instance.user.email

    def validate_profile_picture(self, value):
        max_size = 2 * 1024 * 1024
        return validate_image_size(value, max_size)

    def get_user(self, instance):
        return instance.user.id

    def get_active_flag(self, instance):
        return instance.user.is_active

    def update(self, instance, validated_data):
        profile_picture = validated_data.pop("profile_picture", None)

        if profile_picture:
            _, extension = os.path.splitext(profile_picture.name)
            filename = f"{uuid.uuid4()}{extension}"

            instance.profile_picture.save(filename, profile_picture, save=False)
        return super().update(instance, validated_data)


class UpdateUserStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "is_active",
        ]


class EducationLevelSerializer(serializers.ModelSerializer):
    class Meta:
        model = EducationLevel
        fields = ["id", "name"]


class EditStudentNameSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentProfile
        fields = ["first_name", "middle_name", "last_name"]


class EducationLevelCourseCountSerializer(serializers.ModelSerializer):
    count = serializers.SerializerMethodField()

    class Meta:
        model = EducationLevel
        fields = ["id", "name", "slug", "count"]

    def get_count(self, obj):
        return Course.objects.filter(course_level=obj.id).count()

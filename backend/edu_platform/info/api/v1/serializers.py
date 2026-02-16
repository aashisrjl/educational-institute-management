from rest_framework import serializers

from edu_platform.college.models import College
from edu_platform.rating.models import UserRating
from edu_platform.school.models import Program, School
from edu_platform.university.models import University


class GetCollegeSerializer(serializers.ModelSerializer):
    courses = serializers.SerializerMethodField()
    rating = serializers.SerializerMethodField()
    logo = serializers.ImageField(source="college_detail.logo", read_only=True)
    cover_image = serializers.ImageField(
        source="college_detail.cover_image", read_only=True
    )
    universities = serializers.ListField(child=serializers.CharField(), read_only=True)

    class Meta:
        model = College
        fields = [
            "id",
            "name",
            "address",
            "logo",
            "rating",
            "courses",
            "universities",
            "is_featured",
            "cover_image",
            "slug",
        ]
        read_only_fields = ["id", "slug"]

    def get_courses(self, obj):
        is_featured = self.context.get("is_featured_param")
        if is_featured == "true":
            courses = (
                College.objects.prefetch_related("college_course__course")
                .filter(is_featured=True, id=obj.pk)
                .values_list("college_course__course__code", flat=True)
            )
        else:
            courses = (
                College.objects.prefetch_related("college_course__course")
                .filter(id=obj.pk)
                .values_list("college_course__course__code", flat=True)
            )
        return courses

    def get_rating(self, obj):
        overall_rating = UserRating.overall_average("college", obj.id)
        return overall_rating


class GetUniversitySerializer(serializers.ModelSerializer):
    courses = serializers.SerializerMethodField()
    rating = serializers.SerializerMethodField()
    logo = serializers.ImageField(source="university_detail.logo", read_only=True)
    cover_image = serializers.ImageField(
        source="university_detail.cover_image", read_only=True
    )

    class Meta:
        model = University
        fields = [
            "id",
            "name",
            "logo",
            "courses",
            "rating",
            "is_featured",
            "cover_image",
            "slug",
        ]
        read_only_fields = ["id", "slug"]

    def get_courses(self, obj):
        is_featured = self.context.get("is_featured_param")
        if is_featured == "true":
            courses = (
                University.objects.prefetch_related("course")
                .filter(is_featured=True, id=obj.pk)
                .values_list("course__code", flat=True)
            )
        else:
            courses = (
                University.objects.prefetch_related("course")
                .filter(id=obj.pk)
                .values_list("course__code", flat=True)
            )
        return courses

    def get_rating(self, obj):
        overall_rating = UserRating.overall_average("university", obj.id)
        return overall_rating


class GetSchoolSerializer(serializers.ModelSerializer):
    programme = serializers.SerializerMethodField()
    rating = serializers.SerializerMethodField()
    logo = serializers.ImageField(source="school_detail.logo", read_only=True)
    cover_image = serializers.ImageField(
        source="school_detail.cover_image", read_only=True
    )

    class Meta:
        model = School
        fields = [
            "id",
            "name",
            "address",
            "logo",
            "programme",
            "rating",
            "is_featured",
            "cover_image",
            "slug",
        ]
        read_only_fields = ["id", "slug"]

    def get_programme(self, obj):
        programme = Program.objects.filter(school=obj).values_list("name", flat=True)
        return programme

    def get_rating(self, obj):
        overall_rating = UserRating.overall_average("school", obj.id)
        return overall_rating

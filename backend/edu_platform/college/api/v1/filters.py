from django_filters import rest_framework as filters

from edu_platform.college.models import College
from edu_platform.course.api.v1.filters import CharInFilter


class CollegeFilter(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    address = filters.CharFilter(field_name="address", lookup_expr="icontains")
    university = CharInFilter(
        field_name="college_collegeuniversity__university__slug",
    )
    course = CharInFilter(
        field_name="college_course__course__slug",
    )
    min_fee = filters.NumberFilter(
        field_name="college_course__course_fee",
        lookup_expr="gte",
    )
    max_fee = filters.NumberFilter(
        field_name="college_course__course_fee",
        lookup_expr="lte",
    )
    district = CharInFilter(field_name="district__name_en")
    province = CharInFilter(field_name="district__province__name_en")

    class Meta:
        model = College
        fields = [
            "name",
            "address",
            "university",
            "course",
            "min_fee",
            "max_fee",
            "district",
            "province",
        ]


class CoursesFeesFilter(filters.FilterSet):
    course = filters.CharFilter(field_name="course__name", lookup_expr="icontains")
    course_fee = filters.CharFilter(field_name="course_fee", lookup_expr="icontains")

    class Meta:
        model = College
        fields = [
            "course",
            "course_fee",
        ]

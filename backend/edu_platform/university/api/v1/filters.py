from django_filters import rest_framework as filters

from edu_platform.course.api.v1.filters import CharInFilter
from edu_platform.university.models import University


class UniversityFilter(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    code = filters.CharFilter(field_name="code", lookup_expr="icontains")
    course = CharInFilter(field_name="course__name")

    class Meta:
        model = University
        fields = ["name", "code", "course"]

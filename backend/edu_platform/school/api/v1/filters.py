from django_filters import rest_framework as filters

from edu_platform.course.api.v1.filters import CharInFilter
from edu_platform.school.models import Admission, Program, School


class SchoolFilter(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    address = filters.CharFilter(field_name="address", lookup_expr="icontains")
    district = CharInFilter(field_name="district__name_en")
    province = CharInFilter(field_name="district__province__name_en")

    class Meta:
        model = School
        fields = ["name", "address", "district", "province"]


class ProgramFilter(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")

    class Meta:
        model = Program
        fields = [
            "name",
        ]


class AdmissionFilter(filters.FilterSet):
    class_name = filters.CharFilter(field_name="class_name", lookup_expr="icontains")

    class Meta:
        model = Admission
        fields = [
            "class_name",
        ]

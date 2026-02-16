from django_filters import rest_framework as filters

from edu_platform.entrance.models import AdmissionTest


class AdmissionTestFilterSet(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    code = filters.CharFilter(field_name="code", lookup_expr="icontains")

    class Meta:
        model = AdmissionTest
        fields = ("name", "code")

from django_filters import rest_framework as filters

from edu_platform.student.models import StudentProfile


class StudentFilterSet(filters.FilterSet):
    active = filters.BooleanFilter(field_name="user__is_active")
    phone_number = filters.CharFilter(
        field_name="phone_number", lookup_expr="icontains"
    )

    class Meta:
        model = StudentProfile
        fields = (
            "active",
            "phone_number",
        )

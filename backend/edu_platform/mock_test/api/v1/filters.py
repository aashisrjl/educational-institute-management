from django_filters import rest_framework as filters

from edu_platform.mock_test.models import MockTest


class MockTestFilterSet(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    course = filters.CharFilter(
        field_name="admission_test__test_course__course__slug", lookup_expr="icontains"
    )

    class Meta:
        model = MockTest
        fields = ("name", "admission_test__test_course__course__slug")


class MockExamFilterSet(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    admission_test = filters.CharFilter(
        field_name="admission_test__name", lookup_expr="icontains"
    )

    class Meta:
        model = MockTest
        fields = (
            "name",
            "admission_test__name",
        )

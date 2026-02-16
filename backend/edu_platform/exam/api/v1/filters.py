from django_filters import rest_framework as filters

from edu_platform.exam.models import Exam, ExamCenter


class LiveExamFilterSet(filters.FilterSet):
    start_date = filters.DateFilter(field_name="date", lookup_expr="gte")
    end_date = filters.DateFilter(field_name="date", lookup_expr="lte")
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    admission_test = filters.CharFilter(
        field_name="admission_test", lookup_expr="icontains"
    )

    class Meta:
        model = Exam
        fields = (
            "start_date",
            "end_date",
        )


class ExamFilterSet(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    admission_test = filters.CharFilter(
        field_name="admission_test__name", lookup_expr="icontains"
    )

    class Meta:
        model = Exam
        fields = (
            "name",
            "admission_test__name",
        )


class ExamCenterFilterSet(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    code = filters.CharFilter(field_name="code", lookup_expr="icontains")

    class Meta:
        model = ExamCenter
        fields = (
            "name",
            "code",
        )

from django.db.models import CharField, Subquery
from django.db.models.functions import Cast
from django_filters import BaseInFilter, CharFilter
from django_filters import rest_framework as filters

from edu_platform.course.models import Course
from edu_platform.student.models import EducationLevel


class CharInFilter(BaseInFilter, CharFilter):
    """
    Custom filter to allow filtering a CharField with multiple values
    using the 'in' lookup.
    """

    def __init__(self, *args, **kwargs):
        kwargs.setdefault("lookup_expr", "in")
        super().__init__(*args, **kwargs)


class CourseFilter(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")
    code = filters.CharFilter(field_name="code", lookup_expr="icontains")
    university = CharInFilter(field_name="university__slug")
    education_level = CharInFilter(method="filter_by_education_level")

    class Meta:
        model = Course
        fields = [
            "name",
            "code",
            "university",
            "education_level",
        ]

    def filter_by_education_level(self, queryset, name, value):
        """
        Custom filter to filter courses by the name of their associated education level.
        """
        education_level_ids = (
            EducationLevel.objects.filter(slug__in=value)
            .annotate(edu_level_id=Cast("id", output_field=CharField()))
            .values("edu_level_id")
        )
        return queryset.filter(course_level__in=Subquery(education_level_ids))

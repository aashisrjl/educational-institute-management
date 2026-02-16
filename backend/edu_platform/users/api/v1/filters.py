from django.contrib.contenttypes.models import ContentType
from django.db.models import Q
from django_filters import rest_framework as filters

from edu_platform.common.models import ClaimRequest


class UserFilterSet(filters.FilterSet):
    search = filters.CharFilter(method="filter_by_search", label="Search")

    class Meta:
        model = ClaimRequest
        fields = ["search"]

    def filter_by_search(self, queryset, name, value, *args, **kwargs):
        """
        Custom filter method to search by multiple fields, including institution_name.
        """
        search_filter = (
            Q(full_name__icontains=value)
            | Q(official_email__icontains=value)
            | Q(mobile_no__icontains=value)
            | Q(landline_no__icontains=value)
            | Q(designation__icontains=value)
        )
        content_type = ContentType.objects.get(
            model=self.request.parser_context.get("kwargs").get("entity_type")
        )
        related_model = content_type.model_class()
        matching_ids = related_model.objects.filter(name__icontains=value).values_list(
            "id", flat=True
        )

        return queryset.filter(search_filter | Q(entity_id__in=matching_ids))

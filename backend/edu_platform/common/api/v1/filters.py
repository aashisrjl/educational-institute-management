from django_filters import rest_framework as filters

from edu_platform.common.models import Article


class ArticleFilter(filters.FilterSet):
    title = filters.CharFilter(lookup_expr="icontains")

    class Meta:
        model = Article
        fields = [
            "title",
        ]

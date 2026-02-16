from django_filters import rest_framework as filters

from edu_platform.lms.models import Artifacts, LiveClasses, Note


class ArtifactFilter(filters.FilterSet):
    title = filters.CharFilter(field_name="title", lookup_expr="icontains")

    class Meta:
        model = Artifacts
        fields = ["title"]


class NoteFilter(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")

    class Meta:
        model = Note
        fields = ["name"]


class LiveClassFilter(filters.FilterSet):
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")

    class Meta:
        model = LiveClasses
        fields = ["name"]

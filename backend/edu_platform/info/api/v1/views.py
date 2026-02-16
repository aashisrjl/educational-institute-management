from django.contrib.postgres.aggregates import ArrayAgg
from django.db.models import OuterRef, Subquery, Value
from django.db.models.functions import Coalesce
from drf_spectacular.utils import OpenApiParameter, OpenApiTypes, extend_schema
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from edu_platform.college.models import College, CollegeUniversity
from edu_platform.info.api.v1.serializers import (
    GetCollegeSerializer,
    GetSchoolSerializer,
    GetUniversitySerializer,
)
from edu_platform.school.models import School
from edu_platform.university.models import University


class GetInstitutionView(APIView):
    """
    This api returns a list of institutions according to the query params
    provided in the url that has is_featured field as True and returns all the
    available institutions if the is_featured field is False.
    """

    permission_classes = []

    @extend_schema(
        operation_id="API To GET Featured institutions",
        description="""
        This API is to retrive all the featured institutions from the record.
        """,
        summary="EP-GetInstitution-03",
        parameters=[
            OpenApiParameter(
                name="is_featured",
                description="Get institutions with is_featured as True",
                required=False,
                type=OpenApiTypes.BOOL,
                location=OpenApiParameter.QUERY,
            ),
        ],
    )
    def get(self, request, *args, **kwargs):
        institution_type = kwargs.get("institution_type").lower()
        is_featured_param = request.GET.get("is_featured")
        if institution_type == "college":
            if is_featured_param == "true":
                featured_institutions = College.objects.filter(is_featured=True).all()
            else:
                featured_institutions = College.objects.all()
            universities_subquery = (
                CollegeUniversity.objects.filter(college=OuterRef("id"))
                .values("college")
                .annotate(
                    university_names=Coalesce(ArrayAgg("university__name"), Value([]))
                )
                .values("university_names")
            )
            featured_institutions = featured_institutions.annotate(
                universities=(Subquery(universities_subquery))
            )
            serializer = GetCollegeSerializer(
                featured_institutions,
                context={"is_featured_param": is_featured_param},
                many=True,
            )
        elif institution_type == "university":
            if is_featured_param == "true":
                featured_institutions = University.objects.filter(
                    is_featured=True
                ).all()
            else:
                featured_institutions = University.objects.all()
            serializer = GetUniversitySerializer(featured_institutions, many=True)
        elif institution_type == "school":
            if is_featured_param == "true":
                featured_institutions = School.objects.filter(is_featured=True).all()
            else:
                featured_institutions = School.objects.all()
            serializer = GetSchoolSerializer(featured_institutions, many=True)
        else:
            return Response(
                {"message": "Invalid institution type.", "data": []},
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(
            {
                "message": "Featured institutions retrieved successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

# serializers.py
from django.http import Http404
from django.shortcuts import get_object_or_404
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from edu_platform.entrance.api.v1.serializers import AdmissionTestSerializer
from edu_platform.mock_test.models import MockTest, MockTestSet, QuestionSet


class MockTestSetSerializer(serializers.ModelSerializer):
    class Meta:
        model = MockTestSet
        fields = ["id", "mock_test", "question_set"]


class MockTestSerializer(serializers.ModelSerializer):
    question_set_id = serializers.IntegerField(write_only=True, required=True)
    mock_test_set = MockTestSetSerializer(
        source="mock_tests_set_mock_test", many=True, read_only=True
    )
    admission_test_details = AdmissionTestSerializer(
        read_only=True, source="admission_test"
    )
    question_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = MockTest
        fields = [
            "id",
            "name",
            "admission_test",
            "question_set_id",
            "admission_test_details",
            "mock_test_set",
            "question_count",
        ]

    def validate_question_set_id(self, value):
        try:
            get_object_or_404(QuestionSet, id=value)
        except Http404:
            raise ValidationError("Question set not found.")
        return value

    def create(self, validated_data):
        question_set_id = validated_data.pop("question_set_id")
        mock_test = MockTest.objects.create(**validated_data)
        question_set = get_object_or_404(QuestionSet, id=question_set_id)
        MockTestSet.objects.create(mock_test=mock_test, question_set=question_set)
        return mock_test

    def update(self, instance, validated_data):
        question_set_id = validated_data.pop("question_set_id")
        instance = super().update(instance, validated_data)
        question_set = get_object_or_404(QuestionSet, id=question_set_id)
        MockTestSet.objects.filter(mock_test=instance).delete()
        MockTestSet.objects.create(mock_test=instance, question_set=question_set)
        return instance

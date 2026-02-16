from django.utils import timezone
from rest_framework import serializers

from edu_platform.ask_and_answer.models import FAQ, AskAndAnswer
from edu_platform.core.utils import check_object
from edu_platform.student.models import StudentProfile


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = [
            "id",
            "question_text",
            "answer_text",
            "entity_id",
            "entity_type",
        ]
        read_only_fields = [
            "id",
            "entity_id",
            "entity_type",
        ]

    def validate(self, attrs):
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)
        return attrs

    def create(self, validated_data):
        faq = FAQ.objects.create(
            entity_id=self.context.get("entity_id"),
            entity_type=self.context.get("entity_type"),
            **validated_data,
        )
        faq.save()
        return faq


class AskAndAnswerAskTextSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    ask_text = serializers.CharField(max_length=200, required=True)
    ask_user = serializers.CharField(max_length=50, read_only=True)
    answer_user = serializers.CharField(max_length=50, read_only=True)
    entity_id = serializers.IntegerField(read_only=True)
    entity_type = serializers.CharField(max_length=20, read_only=True)
    created_at = serializers.DateTimeField(read_only=True)
    updated_at = serializers.DateTimeField(read_only=True)

    def validate(self, attrs):
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)
        return attrs

    def create(self, validated_data):
        ask_and_answer = AskAndAnswer.objects.create(
            ask_user=self.context.get("user"),
            entity_id=self.context.get("entity_id"),
            entity_type=self.context.get("entity_type"),
            **validated_data,
        )
        ask_and_answer.save()
        return ask_and_answer

    def update(self, instance, validated_data):
        instance.ask_text = validated_data.get("ask_text", instance.ask_text)
        instance.updated_at = timezone.now()
        instance.save()
        return instance


class AskAndAnswerSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    ask_text = serializers.CharField(max_length=200, read_only=True)
    answer_text = serializers.CharField(max_length=None)
    ask_user = serializers.CharField(max_length=50, read_only=True)
    answer_user = serializers.CharField(max_length=50, read_only=True)
    ask_user_profile_picture = serializers.ImageField(
        read_only=True, source="ask_user.student_profile.profile_picture"
    )
    entity_id = serializers.IntegerField(read_only=True)
    entity_type = serializers.CharField(max_length=20, read_only=True)
    created_at = serializers.DateTimeField(read_only=True)
    updated_at = serializers.DateTimeField(read_only=True)

    def validate(self, attrs):
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)
        return attrs

    def update(self, instance, validated_data):
        if validated_data.get("answer_text"):
            instance.answer_text = validated_data.get(
                "answer_text", instance.answer_text
            )
            instance.answer_user = self.context.get("user")
        instance.save()
        return instance

    def to_representation(self, instance):
        representation = super().to_representation(instance)

        try:
            first_name = instance.ask_user.student_profile.first_name
            middle_name = instance.ask_user.student_profile.middle_name
            last_name = instance.ask_user.student_profile.last_name
        except StudentProfile.DoesNotExist:
            representation["ask_user"] = ""
            return representation

        if middle_name:
            full_name = f"{first_name} {middle_name} {last_name}"
        else:
            full_name = f"{first_name} {last_name}"

        representation["ask_user"] = full_name

        if instance.answer_user:
            if instance.answer_user.role.code == "college_admin":
                representation["answer_user"] = instance.answer_user.college_user.name
            elif instance.answer_user.role.code == "super_admin":
                representation["answer_user"] = "Saral Shikshya"

        return representation

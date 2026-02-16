from django.db.models import Q
from rest_framework import serializers

from edu_platform.common.models import ContentHeader
from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import check_object
from edu_platform.course.models import Course
from edu_platform.entrance.models import AdmissionTest
from edu_platform.lms.models import (
    Artifacts,
    ClassSchedule,
    ExamPattern,
    LiveClasses,
    Note,
    SectionTopics,
)
from edu_platform.lms.utils import get_site_title


class NoteSerializer(serializers.ModelSerializer):
    entity_type = serializers.CharField()
    entity_id = serializers.IntegerField(read_only=True)
    slug = serializers.SlugField(write_only=True)

    class Meta:
        model = Note
        fields = [
            "id",
            "name",
            "description",
            "entity_type",
            "entity_id",
            "slug",
            "is_active",
            "file",
        ]

    def validate(self, attrs):
        if "entity_type" in attrs:
            entity_type = attrs.get("entity_type")

        if "slug" in attrs:
            slug = attrs.pop("slug")
            if entity_type == "admissiontest":
                entity_id = slug
            else:
                entity_id = get_entity_from_slug(entity_type, slug)
            attrs.update({"entity_id": entity_id})

        check_object(attrs)
        return attrs

    def create(self, validated_data):
        return Note.objects.create(**validated_data)

    def update(self, instance, validated_data):
        validated_data.pop("entity_type", None)
        validated_data.pop("entity_id", None)
        validated_data.pop("slug", None)
        return super().update(instance, validated_data)


class ExamPatternSerializer(serializers.ModelSerializer):
    section_topics = serializers.SerializerMethodField()
    entity_type = serializers.CharField()
    entity_id = serializers.IntegerField(read_only=True)
    slug = serializers.SlugField(write_only=True)

    class Meta:
        model = ExamPattern
        fields = [
            "id",
            "section_name",
            "number_of_questions",
            "maximum_marks",
            "is_active",
            "section_topics",
            "entity_type",
            "entity_id",
            "slug",
        ]

    def get_section_topics(self, obj):
        section_topics = SectionTopics.objects.filter(exam_pattern=obj.id).values_list(
            "topic_name", flat=True
        )
        return section_topics

    def validate(self, attrs):
        if "entity_type" in attrs:
            entity_type = attrs.get("entity_type")

        if "slug" in attrs:
            slug = attrs.pop("slug")
            if entity_type == "admissiontest":
                entity_id = slug
            else:
                entity_id = get_entity_from_slug(entity_type, slug)
            attrs.update({"entity_id": entity_id})
        return attrs

    def create(self, validated_data):
        return ExamPattern.objects.create(**validated_data)

    def update(self, instance, validated_data):
        validated_data.pop("entity_type", None)
        validated_data.pop("entity_id", None)
        validated_data.pop("slug", None)
        return super().update(instance, validated_data)


class MaterialSerializer(serializers.Serializer):
    details = serializers.SerializerMethodField()
    books = serializers.SerializerMethodField()
    live_classes = serializers.SerializerMethodField()
    audio_video = serializers.SerializerMethodField()
    question_set_solution = serializers.SerializerMethodField()
    exam_pattern = serializers.SerializerMethodField()
    notes = serializers.SerializerMethodField()
    lms_header = serializers.SerializerMethodField()

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.entity_id = self.context.get("entity_id", None)
        self.entity_type = self.context.get("entity_type", None)
        self.attrs = {"entity_id": self.entity_id, "entity_type": self.entity_type}
        self.entity = check_object(self.attrs)

    class Meta:
        fields = [
            "details",
            "lms_header",
            "books",
            "live_classes",
            "audio_video",
            "question_set_solution",
            "exam_pattern",
            "notes",
        ]

    def get_lms_header(self, obj):
        if self.entity_type == "course":
            header = ContentHeader.objects.filter(header_category="lms_course").values()
        else:
            header = ContentHeader.objects.filter(
                header_category="admission_test"
            ).values()
        return header

    def get_details(self, obj):
        if self.entity_type == "course":
            details = Course.objects.filter(id=self.entity_id).values().first()
            site_title_serializer = get_site_title("lmscourse", self.entity_id, "info")
        else:
            details = AdmissionTest.objects.filter(id=self.entity_id).values().first()
            site_title_serializer = get_site_title(
                "admissiontest", self.entity_id, "info"
            )
        data = {
            "about_course": details,
            "site_header_content": site_title_serializer.data,
            "code": "info",
        }
        return data

    def get_books(self, obj):
        books = Artifacts.objects.filter(
            entity_id=self.entity_id,
            entity_type=self.entity_type,
            type="book",
            is_active=True,
        )[:4]
        if self.entity_type == "course":
            site_title_serializer = get_site_title("lmscourse", self.entity_id, "book")
        else:
            site_title_serializer = get_site_title(
                "admissiontest", self.entity_id, "book"
            )

        serializer = ArtifactSerializer(books, many=True)

        data = {
            "book_detail": serializer.data,
            "site_header_content": site_title_serializer.data,
            "code": "book",
        }

        return data

    def get_live_classes(self, obj):
        live_classes = LiveClasses.objects.filter(
            entity_id=self.entity_id, entity_type=self.entity_type, is_active=True
        ).values()[:4]
        if self.entity_type == "course":
            site_title_serializer = get_site_title(
                "lmscourse", self.entity_id, "live_classes"
            )
        else:
            site_title_serializer = get_site_title(
                "admissiontest", self.entity_id, "live_classes"
            )
        data = {
            "live_classes_detail": live_classes,
            "site_header_content": site_title_serializer.data,
            "code": "live_classes",
        }
        return data

    def get_audio_video(self, obj):
        audio_video = Artifacts.objects.filter(
            Q(entity_id=self.entity_id)
            & Q(is_active=True)
            & Q(entity_type=self.entity_type)
            & (Q(type="audio") | Q(type="video"))
        )[:5]
        audio_video_serializer = ArtifactSerializer(audio_video, many=True)
        video = Artifacts.objects.filter(
            entity_id=self.entity_id,
            entity_type=self.entity_type,
            type="video",
            is_active=True,
        )[:5]
        video_serializer = ArtifactSerializer(video, many=True)
        audio = Artifacts.objects.filter(
            entity_id=self.entity_id,
            entity_type=self.entity_type,
            type="audio",
            is_active=True,
        )[:5]
        audio_serializer = ArtifactSerializer(audio, many=True)
        if self.entity_type == "course":
            site_title_serializer = get_site_title(
                "lmscourse", self.entity_id, "audio_video"
            )
        else:
            site_title_serializer = get_site_title(
                "admissiontest", self.entity_id, "audio_video"
            )

        data = {
            "audio_video_detail": {
                "audio": audio_serializer.data,
                "video": video_serializer.data,
                "audio_video": audio_video_serializer.data,
            },
            "site_header_content": site_title_serializer.data,
            "code": "audio_video",
        }
        return data

    def get_question_set_solution(self, obj):
        qs_soln = Artifacts.objects.filter(
            entity_id=self.entity_id,
            entity_type=self.entity_type,
            type="qs_soln",
            is_active=True,
        )[:6]
        qs_solution_serializer = ArtifactSerializer(qs_soln, many=True)
        if self.entity_type == "course":
            site_title_serializer = get_site_title(
                "lmscourse", self.entity_id, "qs_soln"
            )
        else:
            site_title_serializer = get_site_title(
                "admissiontest", self.entity_id, "qs_soln"
            )

        data = {
            "question_solution_detail": qs_solution_serializer.data,
            "site_header_content": site_title_serializer.data,
            "code": "question_solution",
        }
        return data

    def get_exam_pattern(self, obj):
        exam_pattern = ExamPattern.objects.filter(
            entity_id=self.entity_id, entity_type=self.entity_type, is_active=True
        ).order_by("id")
        exam_pattern_serializer = ExamPatternSerializer(exam_pattern, many=True)
        if self.entity_type == "course":
            site_title_serializer = get_site_title(
                "lmscourse", self.entity_id, "syllabus"
            )
        else:
            site_title_serializer = get_site_title(
                "admissiontest", self.entity_id, "syllabus"
            )

        data = {
            "exam_patten_detail": exam_pattern_serializer.data,
            "site_header_content": site_title_serializer.data,
            "code": "syllabus",
        }
        return data

    def get_notes(self, obj):
        notes = Note.objects.filter(
            entity_id=self.entity_id, entity_type=self.entity_type, is_active=True
        )[:5]

        serializer = NoteSerializer(notes, many=True)

        if self.entity_type == "course":
            site_title_serializer = get_site_title("lmscourse", self.entity_id, "notes")
        else:
            site_title_serializer = get_site_title(
                "admissiontest ", self.entity_id, "notes"
            )

        data = {
            "note_details": serializer.data,
            "site_header_content": site_title_serializer.data,
            "code": "notes",
        }
        return data


class LMSHomePageSerializer(serializers.Serializer):
    popular_books = serializers.SerializerMethodField()
    notes = serializers.SerializerMethodField()
    audio_video = serializers.SerializerMethodField()
    question_set_solution = serializers.SerializerMethodField()

    class Meta:
        fields = [
            "popular_books",
            "notes",
            "audio_video",
            "question_set_solution",
        ]

    def get_popular_books(self, obj):
        books = Artifacts.objects.filter(type="book").filter(is_active=True)[:4]
        serializer = ArtifactSerializer(books, many=True)
        return serializer.data

    def get_notes(self, obj):
        notes = Note.objects.filter(is_active=True)[:5]
        serializer = NoteSerializer(notes, many=True)
        return serializer.data

    def get_audio_video(self, obj):
        audio_video = Artifacts.objects.filter(
            Q(type="audio") | Q(type="video", is_active=True)
        )[:5]
        video = Artifacts.objects.filter(type="video", is_active=True)[:5]
        audio = Artifacts.objects.filter(type="audio", is_active=True)[:5]
        audio_video_serializer = ArtifactSerializer(audio_video, many=True)
        audio_serializer = ArtifactSerializer(audio, many=True)
        video_serializer = ArtifactSerializer(video, many=True)
        data = {
            "audio_video": audio_video_serializer.data,
            "video": video_serializer.data,
            "audio": audio_serializer.data,
        }
        return data

    def get_question_set_solution(self, obj):
        question_set_solution = Artifacts.objects.filter(
            type="qs_soln", is_active=True
        ).all()[:4]
        serializer = ArtifactSerializer(question_set_solution, many=True)
        return serializer.data


class ArtifactSerializer(serializers.ModelSerializer):
    slug = serializers.SlugField(write_only=True)

    class Meta:
        model = Artifacts
        fields = [
            "id",
            "title",
            "author",
            "file",
            "url",
            "description",
            "type",
            "entity_type",
            "entity_id",
            "is_active",
            "slug",
        ]
        read_only_fields = ["entity_id"]

    def validate(self, attrs):
        """
        Custom validation to ensure either a file or a URL is provided and entity_type and entity_id are valid.
        """
        request_method = self.context.get("request_method")

        if "entity_type" in attrs:
            entity_type = attrs.get("entity_type")

        if "slug" in attrs:
            slug = attrs.pop("slug")
            if entity_type == "admissiontest":
                entity_id = slug
            else:
                entity_id = get_entity_from_slug(entity_type, slug)
            attrs.update({"entity_id": entity_id})

        if request_method == "POST":
            check_object(attrs)

            if not attrs.get("file") and not attrs.get("url"):
                raise serializers.ValidationError(
                    "Either a file or a URL must be provided."
                )
            if attrs.get("file") and attrs.get("url"):
                raise serializers.ValidationError(
                    "You cannot provide both a file and a URL. Please choose one."
                )
            if self.context.get("type") == "book" and attrs.get("author") is None:
                raise serializers.ValidationError(
                    "You cannot keep empty author while adding book"
                )

            if self.context.get("type") == "video" and attrs.get("url") is None:
                raise serializers.ValidationError(
                    "You cannot keep empty url while adding video"
                )

        return attrs

    def create(self, validated_data):
        return Artifacts.objects.create(**validated_data)

    def update(self, instance, validated_data):
        validated_data.pop("entity_type", None)
        validated_data.pop("entity_id", None)
        return super().update(instance, validated_data)


class SectionTopicsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SectionTopics
        fields = ["id", "topic_name", "exam_pattern", "is_active"]


class LiveClassesSerializer(serializers.ModelSerializer):
    slug = serializers.SlugField(write_only=True)

    class Meta:
        model = LiveClasses
        fields = [
            "id",
            "name",
            "course_by",
            "description",
            "slug",
            "entity_id",
            "entity_type",
            "is_active",
            "instructor_image",
        ]
        read_only_fields = ["entity_id"]

    def validate(self, attrs):
        if "entity_type" in attrs:
            entity_type = attrs.get("entity_type")

        if "slug" in attrs:
            slug = attrs.pop("slug")
            if entity_type == "admissiontest":
                entity_id = slug
            else:
                entity_id = get_entity_from_slug(entity_type, slug)
            attrs.update({"entity_id": entity_id})

        return attrs


class ClassScheduleReverseSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClassSchedule
        fields = ["id", "start_time", "end_time", "live_class", "url", "is_active"]


class ClassScheduleSerializer(serializers.ModelSerializer):
    class_list = serializers.ListField(
        write_only=True, child=ClassScheduleReverseSerializer()
    )

    class Meta:
        model = ClassSchedule
        fields = [
            "id",
            "start_time",
            "end_time",
            "live_class",
            "class_list",
            "url",
            "is_active",
        ]

    def create(self, validated_data):
        if validated_data.get("class_list") != []:
            class_list = validated_data.pop("class_list")
            class_items = [ClassSchedule(**item_data) for item_data in class_list]
            ClassSchedule.objects.bulk_create(class_items)
            return super().create(validated_data)
        validated_data.pop("class_list")
        return super().create(validated_data)

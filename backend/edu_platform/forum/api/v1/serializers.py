from django.contrib.auth import get_user_model
from django.db.models import BooleanField, Case, Exists, OuterRef, Value, When
from django_filters import rest_framework as filters
from rest_framework import exceptions, serializers

from edu_platform.common.utils import get_entity_from_slug
from edu_platform.core.utils import (
    check_object,
    decode_base64_image,
    generate_unique_code,
)
from edu_platform.forum.models import Comment, Forum, LikeForum, ReportForum
from edu_platform.student.models import StudentProfile

User = get_user_model()


class ForumFilterSet(filters.FilterSet):
    start_date = filters.DateFilter(field_name="created_at__date", lookup_expr="gte")
    end_date = filters.DateFilter(field_name="created_at__date", lookup_expr="lte")

    class Meta:
        model = Forum
        fields = (
            "start_date",
            "end_date",
        )


class CommentSerializer(serializers.ModelSerializer):
    text_content = serializers.CharField(allow_blank=True)
    replies = serializers.SerializerMethodField()
    full_name = serializers.CharField(
        source="created_by.student_profile.full_name", read_only=True
    )
    base64_image = serializers.CharField(required=False, write_only=True)
    image = serializers.SerializerMethodField()
    image_name = serializers.CharField(write_only=True, required=False, max_length=255)
    has_liked = serializers.BooleanField(read_only=True)
    editable = serializers.BooleanField(read_only=True)
    image_url = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = Comment
        fields = (
            "id",
            "text_content",
            "is_pinned_comment",
            "created_by",
            "parent",
            "replies",
            "created_at",
            "full_name",
            "image",
            "base64_image",
            "image_name",
            "like_count",
            "has_liked",
            "editable",
            "image_url",
        )
        read_only_fields = ["like_count"]

    def get_image(self, obj):
        if obj.comment_image:
            # Returning only the media path instead of the full URL
            return obj.comment_image.url
        return None

    def validate_base64_image(self, attrs):
        decoded_image = decode_base64_image(
            attrs,
            "forum_comment_image",
            file_name=self.initial_data.get("image_name", None),
        )
        attrs = decoded_image
        return attrs

    def validate(self, attrs):
        attrs.pop("image_name", None)
        validated_data = super().validate(attrs)
        forum_id = self.context["view"].kwargs.get("forum_id")
        forum = Forum.objects.filter(id=forum_id).first()
        if not forum:
            raise exceptions.NotFound("Forum does not exist.")
        if forum.is_locked:
            raise exceptions.ValidationError(
                {"forum": ["The forum is already locked. You cannot post new comment."]}
            )
        if not attrs.get("text_content") and not attrs.get("base64_image"):
            raise exceptions.ValidationError(
                {"message": "An image or text must be provided.", "data": []}
            )
        validated_data["forum"] = forum
        return validated_data

    def create(self, validated_data):
        validated_data.pop("image_url", None)
        base64_image = validated_data.pop("base64_image", None)
        comment = Comment.objects.create(comment_image=base64_image, **validated_data)
        comment.save()
        return comment

    def update(self, instance, validated_data):
        image_url = validated_data.pop("image_url", None)
        if "base64_image" in validated_data:
            base64_image = validated_data.pop("base64_image")
            validated_data.update({"comment_image": base64_image})
        elif not image_url and not validated_data.get("base64_image"):
            instance.comment_image = None
        return super().update(instance, validated_data)

    def save(self, **kwargs):
        if self.validated_data.get("is_pinned_comment") is True:
            Comment.objects.filter(
                forum=self.validated_data["forum"], is_pinned_comment=True
            ).update(is_pinned_comment=False)
        return super().save(**kwargs)

    def get_replies(self, obj):
        """
        Recursively serialize replies as child comment, ensuring to pass the request context.
        """
        if hasattr(obj, "replies"):
            has_liked_subquery = LikeForum.objects.filter(
                entity_id=OuterRef("id"),
                entity_type="comment",
                created_by=self.context.get("request").user,
            )
            replies = obj.replies.annotate(
                has_liked=Exists(has_liked_subquery),
                editable=Case(
                    When(created_by=self.context.get("request").user, then=Value(True)),
                    default=Value(False),
                    output_field=BooleanField(),
                ),
            )
            if replies.exists():
                return CommentSerializer(
                    replies,
                    many=True,
                    context={"request": self.context.get("request")},
                ).data
        return None

    def to_representation(self, instance):
        data = super().to_representation(instance)
        student = StudentProfile.objects.filter(user=instance.created_by).first()
        if student is None:
            raise exceptions.ValidationError(
                {"user": ["Student profile not found for this user."]}
            )
        if student.profile_picture:
            data.update(
                {
                    "full_name": student.full_name,
                    "profile_picture": student.profile_picture.url,
                }
            )
        else:
            data.update({"full_name": student.full_name, "profile_picture": None})
        return data


class ForumSerializer(serializers.ModelSerializer):
    total_comments = serializers.IntegerField(read_only=True)
    is_admin_comment = serializers.BooleanField(read_only=True)
    base_64_image = serializers.CharField(required=False, write_only=True)
    image = serializers.SerializerMethodField()
    full_name = serializers.CharField(
        source="created_by.student_profile.full_name", read_only=True
    )
    slug = serializers.SlugField(write_only=True, required=False)
    image_name = serializers.CharField(write_only=True, required=False, max_length=255)
    has_liked = serializers.BooleanField(read_only=True)
    bookmark_id = serializers.IntegerField(read_only=True, allow_null=True)
    editable = serializers.BooleanField(read_only=True)
    image_url = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = Forum
        fields = (
            "id",
            "question_text",
            "image",
            "code",
            "created_by",
            "created_at",
            "total_comments",
            "is_admin_comment",
            "is_deleted",
            "is_locked",
            "is_active",
            "base_64_image",
            "full_name",
            "slug",
            "entity_type",
            "image_name",
            "like_count",
            "has_liked",
            "bookmark_id",
            "editable",
            "image_url",
        )
        read_only_fields = (
            "code",
            "question_image",
            "created_by",
            "entity_id",
            "like_count",
        )

    def get_image(self, obj):
        if obj.question_image:
            # Returning only the media path instead of the full URL
            return obj.question_image.url
        return None

    def validate_base_64_image(self, attrs):
        decoded_image = decode_base64_image(
            attrs, "forum_image", file_name=self.initial_data.get("image_name", None)
        )
        attrs = decoded_image
        return attrs

    def validate(self, attrs):
        if not attrs.get("question_text") and not attrs.get("base_64_image"):
            raise exceptions.ValidationError(
                {"message": "An image or text must be provided.", "data": []}
            )
        return attrs

    def create(self, validated_data):
        validated_data.pop("image_name", None)
        validated_data.pop("image_url", None)
        entity_type = validated_data.get("entity_type")
        if "slug" in validated_data:
            slug = validated_data.pop("slug")
            entity_id = get_entity_from_slug(entity_type, slug)
        else:
            entity_id = None

        if entity_id and entity_type:
            check_object({"entity_id": entity_id, "entity_type": entity_type})
        elif entity_id or entity_type:
            raise exceptions.ValidationError(
                {
                    "message": "Both entity_id and entity_type must be provided or neither should be provided.",
                    "data": [],
                }
            )

        user = self.context["user"]
        validated_data["created_by"] = user
        validated_data["code"] = generate_unique_code(Forum)
        validated_data["question_image"] = validated_data.pop("base_64_image", None)
        validated_data["entity_id"] = entity_id
        return super().create(validated_data)

    def update(self, instance, validated_data):
        validated_data.pop("image_name", None)
        image_url = validated_data.pop("image_url", None)
        if "base_64_image" in validated_data:
            base_64_image = validated_data.pop("base_64_image")
            validated_data.update({"question_image": base_64_image})
        elif not image_url and not validated_data.get("base_64_image"):
            instance.question_image = None
        return super().update(instance, validated_data)

    def to_representation(self, instance):
        data = super().to_representation(instance)
        student = StudentProfile.objects.filter(user=instance.created_by).first()
        if student is None:
            raise exceptions.ValidationError(
                {"user": ["Student profile not found for this user."]}
            )
        if student.profile_picture:
            data.update(
                {
                    "full_name": student.full_name,
                    "profile_picture": student.profile_picture.url,
                }
            )
        else:
            data.update({"full_name": student.full_name, "profile_picture": None})
        return data


class ReportForumSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(read_only=True)
    text_content = serializers.CharField(read_only=True)
    forum_id = serializers.IntegerField(read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = ReportForum
        fields = [
            "id",
            "report_type",
            "reason",
            "is_resolved",
            "forum_id",
            "entity_id",
            "entity_type",
            "full_name",
            "text_content",
            "created_at",
            "image",
        ]
        read_only_fields = ["id", "created_at"]

    def get_image(self, obj):
        if obj.entity_type == "forum":
            forum_obj = Forum.objects.filter(id=obj.entity_id).first()
            if forum_obj and forum_obj.question_image:
                return forum_obj.question_image.url
        elif obj.entity_type == "comment":
            comment_obj = Comment.objects.filter(id=obj.entity_id).first()
            if comment_obj and comment_obj.comment_image:
                return comment_obj.comment_image.url
        return None

    def validate(self, data):
        entity_id = data.get("entity_id")
        entity_type = data.get("entity_type")
        user = self.context.get("user")
        if entity_type == "forum":
            forum = Forum.objects.filter(id=entity_id)
            if not forum.exists():
                raise exceptions.ValidationError(
                    {
                        "message": "Forum does not exists.",
                        "data": [],
                    }
                )
            if ReportForum.objects.filter(
                entity_id=entity_id, entity_type=entity_type, created_by=user
            ).exists():
                raise exceptions.ValidationError(
                    {
                        "message": "Report already submitted.",
                        "data": [],
                    }
                )

        elif entity_type == "comment":
            forum = Comment.objects.filter(id=entity_id)
            if not forum.exists():
                raise exceptions.ValidationError(
                    {
                        "message": "Comment does not exists.",
                        "data": [],
                    }
                )
            if ReportForum.objects.filter(
                entity_id=entity_id, entity_type=entity_type, created_by=user
            ).exists():
                raise exceptions.ValidationError(
                    {
                        "message": "Report already submitted.",
                        "data": [],
                    }
                )
        else:
            raise exceptions.ValidationError(
                {
                    "message": "Invalid entity type provided.",
                    "data": [],
                }
            )
        return data


class LikeForumSerializer(serializers.ModelSerializer):
    class Meta:
        model = LikeForum
        fields = [
            "entity_id",
            "entity_type",
            "created_by",
        ]
        read_only_fields = ["created_by"]

    def validate(self, data):
        entity_id = data.get("entity_id")
        entity_type = data.get("entity_type")
        if entity_type == "forum":
            forum = Forum.objects.filter(id=entity_id)
            if not forum.exists():
                raise exceptions.ValidationError(
                    {
                        "message": "Forum does not exists.",
                        "data": [],
                    }
                )
        elif entity_type == "comment":
            forum = Comment.objects.filter(id=entity_id)
            if not forum.exists():
                raise exceptions.ValidationError(
                    {
                        "message": "Comment does not exists.",
                        "data": [],
                    }
                )
        else:
            raise exceptions.ValidationError(
                {
                    "message": "Invalid entity type provided.",
                    "data": [],
                }
            )
        return data

    def create(self, validated_data):
        like, created = LikeForum.objects.get_or_create(
            created_by=self.context.get("user"),
            entity_id=validated_data.get("entity_id"),
            entity_type=validated_data.get("entity_type"),
        )
        if not created:
            like.delete()
            return False, None
        return True, like


class AdminForumDetailSerializer(serializers.ModelSerializer):
    total_comments = serializers.IntegerField(read_only=True)
    image = serializers.SerializerMethodField()
    full_name = serializers.CharField(
        source="created_by.student_profile.full_name", read_only=True
    )
    comments = serializers.SerializerMethodField()
    profile_picture = serializers.CharField(read_only=True)
    is_reported = serializers.BooleanField(read_only=True)

    class Meta:
        model = Forum
        fields = (
            "id",
            "question_text",
            "image",
            "code",
            "created_by",
            "created_at",
            "total_comments",
            "is_deleted",
            "is_locked",
            "is_active",
            "full_name",
            "profile_picture",
            "entity_type",
            "like_count",
            "is_reported",
            "comments",
        )
        read_only_fields = (
            "code",
            "created_by",
            "entity_id",
            "like_count",
        )

    def get_image(self, obj):
        if obj.question_image:
            # Returning only the media path instead of the full URL
            return obj.question_image.url
        return None

    def get_comments(self, obj):
        qs = Comment.objects.filter(forum=obj, parent__isnull=True).order_by(
            "-is_pinned_comment", "-created_at"
        )
        serializer = CommentSerializer(
            qs, many=True, context={"request": self.context.get("request")}
        )
        return serializer.data

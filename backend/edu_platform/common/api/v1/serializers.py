from django.contrib.contenttypes.models import ContentType
from django.db import transaction
from django.db.models import Count, Q
from rest_framework import exceptions, serializers
from rest_framework.exceptions import ValidationError

from edu_platform.college.api.v1.serializers import CollegeSerializer
from edu_platform.college.models import College, CourseCollegeLink
from edu_platform.common.model_choices import HEADER_LIST
from edu_platform.common.models import (
    ApplyRequest,
    Article,
    BaseBookmark,
    ClaimRequest,
    ContentHeader,
    District,
    Message,
    Province,
    SiteTitleContent,
)
from edu_platform.common.utils import create_user
from edu_platform.core.utils import check_object, decode_base64_image, get_or_not_found
from edu_platform.course.api.v1.serializers import CourseSerializer
from edu_platform.course.models import Course
from edu_platform.lms.models import Artifacts
from edu_platform.scholarship.models import ScholarshipRequest
from edu_platform.school.api.v1.serializers import SchoolSerializer
from edu_platform.school.models import School, SchoolLevel
from edu_platform.student.models import StudentProfile
from edu_platform.university.api.v1.serializers import UniversitySerializer
from edu_platform.university.models import University
from edu_platform.users.models import Role, User


class ArticleSerializer(serializers.ModelSerializer):
    base64_image = serializers.CharField(required=False, write_only=True)
    images = serializers.ImageField(read_only=True)
    image_name = serializers.CharField(write_only=True, required=False, max_length=255)

    class Meta:
        model = Article
        fields = [
            "id",
            "title",
            "type",
            "description",
            "date",
            "status",
            "entity_id",
            "entity_type",
            "images",
            "base64_image",
            "image_name",
        ]
        read_only_fields = [
            "id",
            "entity_id",
            "entity_type",
        ]

    def validate_base64_image(self, attrs):
        decoded_image = decode_base64_image(
            attrs, "article_images", file_name=self.initial_data.get("image_name", None)
        )
        attrs = decoded_image
        return attrs

    def validate(self, attrs):
        attrs.pop("image_name", None)
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)
        return attrs

    def create(self, validated_data):
        base64_image = None
        if "base64_image" in validated_data:
            base64_image = validated_data.pop("base64_image")
        article = Article.objects.create(
            created_by=self.context.get("user"),
            entity_id=self.context.get("entity_id"),
            entity_type=self.context.get("entity_type"),
            images=base64_image,
            **validated_data,
        )
        article.save()
        return article

    def update(self, instance, validated_data):
        if "base64_image" in validated_data:
            base64_image = validated_data.pop("base64_image")
            validated_data.update({"images": base64_image})
        return super().update(instance, validated_data)


class ClaimRequestSerializer(serializers.ModelSerializer):
    institution_name = serializers.CharField(allow_null=True)
    is_claimed = serializers.SerializerMethodField()

    class Meta:
        model = ClaimRequest
        fields = [
            "id",
            "full_name",
            "official_email",
            "mobile_no",
            "linked_in_url",
            "landline_no",
            "landline_extension",
            "designation",
            "created_at",
            "updated_at",
            "entity_id",
            "entity_type",
            "status",
            "institution_name",
            "is_claimed",
        ]

    def get_institution_name(self, attrs):
        get_object = ContentType.objects.filter(model=attrs.entity_type)
        if get_object.exists():
            entity_object = get_object.first().model_class()
            if entity_object.objects.filter(id=attrs.entity_id).exists():
                return entity_object.objects.filter(id=attrs.entity_id).first().name
            return None

    def get_is_claimed(self, obj):
        entity_id = obj.entity_id
        entity_type = obj.entity_type
        return ClaimRequest.objects.filter(
            entity_id=entity_id, entity_type=entity_type, status="approved"
        ).exists()

    def validate(self, attrs):
        check_object(attrs)
        if ClaimRequest.objects.filter(official_email=attrs.get("official_email")):
            raise serializers.ValidationError(
                "Claim request already exists with this email !"
            )
        return attrs


class ClaimRequestStatusSerializer(serializers.ModelSerializer):
    entity_id = serializers.IntegerField(write_only=True)
    entity_type = serializers.CharField(max_length=30, write_only=True)

    class Meta:
        model = ClaimRequest
        fields = ["status", "entity_id", "entity_type"]

    def validate(self, attrs):
        entity_id = attrs.get("entity_id")
        entity_type = attrs.get("entity_type")
        status = attrs.get("status")

        if status == "approved":
            approved_claim_exists = ClaimRequest.objects.filter(
                entity_id=entity_id, entity_type=entity_type, status="approved"
            ).exists()

            if approved_claim_exists:
                raise ValidationError(
                    f"An approved claim request already exists for this {entity_type}."
                )

        return attrs

    @transaction.atomic
    def update(self, instance, validated_data):
        if validated_data["status"] == "approved":
            if (
                self.create_user_and_entiy_link(
                    instance, validated_data["entity_id"], validated_data["entity_type"]
                )
                is True
            ):
                instance.status = validated_data.get("status", instance.status)
                instance.save()
        else:
            instance.status = validated_data["status"]
            instance.save()
        return instance

    def create_user_and_entiy_link(self, instance, entity_id, entity_type):
        if User.objects.filter(email=instance.official_email):
            raise exceptions.ValidationError({"detail": "User already exists!"})

        if entity_type == "college":
            college = get_or_not_found(College.objects.all(), id=entity_id)
            role = Role.objects.get(code="college_admin")
            user = create_user(instance, user_type=role)
            if not college.user:
                college.user = user
                college.save()
            return True
        elif entity_type == "school":
            school = get_or_not_found(School.objects.all(), id=entity_id)
            role = Role.objects.get(code="school_admin")
            user = create_user(instance, user_type=role)
            if not school.user:
                school.user = user
                school.save()
            return True
        else:
            raise serializers.ValidationError(
                {"detail": "Entity is not valid, it must be either college or school"}
            )


class MessageSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(read_only=True)
    base64_image = serializers.CharField(required=False, write_only=True)
    file_name = serializers.CharField(write_only=True, required=False, max_length=255)

    class Meta:
        model = Message
        fields = [
            "id",
            "message",
            "image",
            "designation",
            "message_title",
            "message_sub_title",
            "message_by",
            "base64_image",
            "file_name",
        ]
        read_only_fields = ["id"]

    def validate_base64_image(self, attrs):
        decoded_image = decode_base64_image(
            attrs, "message_images", file_name=self.initial_data.get("file_name", None)
        )
        attrs = decoded_image
        return attrs

    def validate(self, attrs):
        attrs.pop("file_name", None)
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)
        return attrs

    def create(self, validated_data):
        base64_image = validated_data.pop("base64_image")
        validated_data.update(
            {
                "entity_id": self.context.get("entity_id"),
                "entity_type": self.context.get("entity_type"),
                "created_by": self.context.get("user"),
                "image": base64_image,
            }
        )
        return super().create(validated_data)

    def update(self, instance, validated_data):
        if "base64_image" in validated_data:
            base64_image = validated_data.pop("base64_image")
            validated_data.update({"image": base64_image})
        return super().update(instance, validated_data)


class HeaderSerializer(serializers.ModelSerializer):
    headers = serializers.ListField(
        child=serializers.CharField(max_length=100), write_only=True
    )

    class Meta:
        model = ContentHeader
        fields = ["id", "headers", "header_code", "header_category"]
        read_only_fields = ["header_code", "header_category"]

    def create(self, validated_data):
        headers = validated_data.get("headers")
        header_category = self.context.get("header_category")

        ContentHeader.objects.filter(header_category=header_category).delete()

        content_headers = [
            ContentHeader(header_code=header, header_category=header_category)
            for header in headers
        ]

        ContentHeader.objects.bulk_create(content_headers)

        return validated_data


class SiteTitleContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteTitleContent
        fields = ["id", "site_title", "site_content", "header_type"]
        read_only_fields = ["header_type"]

    def validate(self, attrs):
        if "entity_id" in self.context and "entity_type" in self.context:
            if self.context.get("entity_type") == "lmscourse":
                self.context.pop("entity_type")
                self.context.update({"entity_type": "course"})
                check_object(self.context)
                self.context.pop("entity_type")
                self.context.update({"entity_type": "lmscourse"})
            else:
                check_object(self.context)

        header_type = self.context.get("header_type")
        valid_header_type = [header[0] for header in HEADER_LIST]
        if header_type not in valid_header_type:
            raise ValidationError("Invalid header type.")

        return attrs

    def create(self, validated_data):
        validated_data.update(
            {
                "entity_id": self.context.get("entity_id"),
                "entity_type": self.context.get("entity_type"),
                "header_type": self.context.get("header_type"),
            }
        )
        return super().create(validated_data)


class SiteTitleContentUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteTitleContent
        fields = ["site_title", "site_content"]


class AllHeaderSerializer(serializers.Serializer):
    key = serializers.CharField()
    value = serializers.CharField()


class HeaderCategorySerializer(serializers.Serializer):
    key = serializers.CharField()
    value = serializers.CharField()


class ApplyRequestSerializer(serializers.ModelSerializer):
    classification_title = serializers.CharField(read_only=True)
    full_name = serializers.CharField(read_only=True)
    email = serializers.EmailField(read_only=True, source="user.email")
    student_phone_number = serializers.CharField(
        read_only=True, source="user.student_profile.phone_number"
    )
    student_previous_institution = serializers.CharField(
        read_only=True, source="user.student_profile.previous_institution"
    )
    student_address = serializers.CharField(
        read_only=True, source="user.student_profile.address"
    )

    class Meta:
        model = ApplyRequest
        fields = [
            "id",
            "classification_id",
            "classification_type",
            "classification_title",
            "user",
            "full_name",
            "email",
            "parent_name",
            "parent_phone_number",
            "status",
            "created_at",
            "student_phone_number",
            "student_previous_institution",
            "student_address",
            "remarks",
        ]
        read_only_fields = [
            "id",
            "user",
            "status",
            "remarks",
        ]
        extra_kwargs = {
            "classification_id": {"required": True},
            "classification_type": {"required": True},
        }

    def validate_classification_id(self, data):
        if (
            self.context.get("entity_type") == "school"
            and not SchoolLevel.objects.filter(id=data).exists()
        ):
            raise ValidationError({"message": "Invalid classification id for school."})
        return data

    def validate(self, data):
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)

        classification_id = data.get("classification_id")
        classification_type = data.get("classification_type")
        if not classification_id:
            try:
                classification_id = self.instance.classification_id
            except AttributeError:
                raise ValidationError("Classification id not provided.")

        if not classification_type:
            try:
                classification_type = self.instance.classification_type
            except AttributeError:
                raise ValidationError("Classification type not provided.")

        if self.context.get("method") == "PATCH":
            # use the current instance's entity id and type when the request method is PATCH
            entity_id = self.instance.entity_id
            entity_type = self.instance.entity_type
        else:
            entity_type = self.context.get("entity_type")
            entity_id = self.context.get("entity_id")

        if entity_type == "college":
            # Checking if the course is provided by the college
            if classification_type == "course":
                course_qs = Course.objects.all()
                course = get_or_not_found(course_qs, id=classification_id)
                if not CourseCollegeLink.objects.filter(
                    college=entity_id, course=course
                ).exists():
                    raise ValidationError(
                        {"message": "Chosen course is not provided by the college."}
                    )
            else:
                raise ValidationError(
                    {"message": "Invalid classification type for college."}
                )
        elif entity_type == "school":
            if classification_type != "level":
                raise ValidationError(
                    {"message": "Invalid classification type for school."}
                )
        else:
            raise ValidationError({"message": "Invalid entity_type."})

        if ApplyRequest.objects.filter(
            user=self.context.get("user"), classification_id=classification_id
        ).exists():
            raise ValidationError("User has already applied for this institute.")

        return data

    def create(self, validated_data):
        apply_request = ApplyRequest.objects.create(
            entity_id=self.context.get("entity_id"),
            entity_type=self.context.get("entity_type"),
            user=self.context.get("user"),
            **validated_data,
        )
        apply_request.save()
        return apply_request

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        if instance.entity_type == "college":
            representation["classification_title"] = (
                CourseCollegeLink.objects.filter(
                    college=instance.entity_id, course=instance.classification_id
                )
                .values_list("course__name", flat=True)
                .first()
            )
        elif instance.entity_type == "school":
            representation["classification_title"] = SchoolLevel.objects.get(
                id=instance.classification_id
            ).level

        try:
            first_name = instance.user.student_profile.first_name
            middle_name = instance.user.student_profile.middle_name
            last_name = instance.user.student_profile.last_name
        except StudentProfile.DoesNotExist:
            representation["full_name"] = ""
            return representation

        if middle_name:
            full_name = f"{first_name} {middle_name} {last_name}"
        else:
            full_name = f"{first_name} {last_name}"

        representation["full_name"] = full_name
        return representation


class ApplyRequestStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = ApplyRequest
        fields = ["status", "remarks"]


class ArtifactBoomarkSerializer(serializers.ModelSerializer):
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
        ]


class BaseBookmarkSerializer(serializers.ModelSerializer):
    entity_details = serializers.SerializerMethodField()

    class Meta:
        model = BaseBookmark
        fields = ["id", "user", "entity_type", "entity_id", "entity_details"]
        read_only_fields = ["user"]

    def get_entity_details(self, obj):
        entity_id = obj.entity_id

        if obj.entity_type == "school":
            return SchoolSerializer(School.objects.get(id=entity_id)).data
        elif obj.entity_type == "college":
            return CollegeSerializer(College.objects.filter(id=entity_id).first()).data
        elif obj.entity_type == "university":
            return UniversitySerializer(University.objects.get(id=entity_id)).data
        elif obj.entity_type == "course":
            return CourseSerializer(Course.objects.get(id=entity_id)).data
        elif obj.entity_type == "artifacts":
            return ArtifactBoomarkSerializer(Artifacts.objects.get(id=entity_id)).data
        return None

    def validate(self, attrs):
        check_object(attrs)

        user = self.context["user"]
        entity_type = attrs.get("entity_type")
        entity_id = attrs.get("entity_id")

        if BaseBookmark.objects.filter(
            user=user, entity_type=entity_type, entity_id=entity_id
        ).exists():
            raise serializers.ValidationError("Bookmark already exists.")

        return attrs

    def create(self, validated_data):
        user = self.context["user"]
        entity_type = validated_data.get("entity_type")
        entity_id = validated_data.get("entity_id")
        return BaseBookmark.objects.create(
            user=user, entity_type=entity_type, entity_id=entity_id
        )


class ScholarshipAdmissionRequestCountSerializer(serializers.Serializer):
    id = serializers.SerializerMethodField()
    name = serializers.SerializerMethodField()
    address = serializers.SerializerMethodField()
    slug = serializers.SerializerMethodField()
    count_data = serializers.SerializerMethodField()

    def get_id(self, obj):
        return obj.id

    def get_name(self, obj):
        return obj.name

    def get_address(self, obj):
        return obj.address

    def get_slug(self, obj):
        return obj.slug

    def get_count_data(self, obj):
        entity_type = self.context.get("entity_type")
        scholarship_count = ScholarshipRequest.objects.filter(
            scholarship__entity_type=entity_type, scholarship__entity_id=obj.id
        ).aggregate(
            scholarship_total_count=Count("scholarship__entity_id"),
            scholarship_pending_count=Count("id", filter=Q(status="pending")),
            scholarship_approved_count=Count("id", filter=Q(status="approved")),
        )

        apply_request_count = ApplyRequest.objects.filter(
            entity_type=entity_type, entity_id=obj.id
        ).aggregate(
            apply_request_total_count=Count("entity_id"),
            apply_request_pending_count=Count("id", filter=Q(status="pending")),
            apply_request_approved_count=Count("id", filter=Q(status="approved")),
        )
        count_data = {**scholarship_count, **apply_request_count}
        return count_data


class ProvinceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Province
        fields = ["id", "name_en", "province_code"]


class DistrictSerializer(serializers.ModelSerializer):
    class Meta:
        model = District
        fields = ["id", "name_en", "province"]


class CollegeCourseFilterSerializer(serializers.ModelSerializer):
    count = serializers.IntegerField()
    university_name = serializers.CharField(source="university.name")

    class Meta:
        model = Course
        fields = ["id", "name", "code", "slug", "count", "university_name"]


class InstitutionDistrictFilterSerializer(serializers.ModelSerializer):
    count = serializers.IntegerField()

    class Meta:
        model = District
        fields = ["id", "name_en", "name_np", "province", "count"]


class InstitutionProvinceFilterSerializer(serializers.ModelSerializer):
    count = serializers.IntegerField()

    class Meta:
        model = Province
        fields = ["id", "name_en", "name_np", "province_code", "count"]


class UniversityCourseFilterSerializer(serializers.Serializer):
    name = serializers.CharField()
    count = serializers.IntegerField()

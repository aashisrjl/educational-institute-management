from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from edu_platform.college.models import CourseCollegeLink
from edu_platform.core.utils import check_object, decode_base64_image, get_or_not_found
from edu_platform.course.models import Course
from edu_platform.scholarship.models import Scholarship, ScholarshipRequest


class ScholarshipSerializer(serializers.ModelSerializer):
    cover_photo = serializers.ImageField(read_only=True)
    base_64_cover_photo = serializers.CharField(write_only=True, required=False)
    scholarship_request_status = serializers.SerializerMethodField(read_only=True)
    cover_photo_name = serializers.CharField(
        write_only=True, required=False, max_length=255
    )

    class Meta:
        model = Scholarship
        fields = [
            "id",
            "cover_photo",
            "base_64_cover_photo",
            "title",
            "deadline",
            "description",
            "is_active",
            "entity_id",
            "entity_type",
            "classification_id",
            "classification_type",
            "created_at",
            "scholarship_request_status",
            "cover_photo_name",
        ]
        read_only_fields = ["id", "entity_id", "entity_type", "created_at"]
        extra_kwargs = {
            "classification_id": {"required": True},
            "classification_type": {"required": True},
        }

    def get_scholarship_request_status(self, instance):
        user = self.context.get("user")
        if user.is_authenticated:
            scholarship_request_status = instance.scholarshiprequest_scholarship.filter(
                user=user
            ).values_list("status", flat=True)
            if scholarship_request_status:
                return scholarship_request_status[0]
        return "unapplied"

    def validate_base_64_cover_photo(self, data):
        decoded_image = decode_base64_image(
            data,
            "scholarship_photos",
            file_name=self.initial_data.get("cover_photo_name", None),
        )
        data = decoded_image
        return data

    def validate(self, data):
        data.pop("cover_photo_name", None)

        # checking entity
        if "entity_id" in self.context and "entity_type" in self.context:
            check_object(self.context)

        if self.context.get("method") == "PATCH":
            # use the current instance's entity id and type when the request method is PATCH
            entity_id = self.instance.entity_id
            entity_type = self.instance.entity_type
        else:
            entity_type = self.context.get("entity_type")
            entity_id = self.context.get("entity_id")

        # use the current instance's classification id and type when not provided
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
        return data

    def create(self, validated_data):
        scholarship = Scholarship.objects.create(
            entity_id=self.context.get("entity_id"),
            entity_type=self.context.get("entity_type"),
            cover_photo=None
            if "base_64_cover_photo" not in validated_data
            else validated_data.pop("base_64_cover_photo"),
            **validated_data
        )
        return scholarship

    def update(self, instance, validated_data):
        if "base_64_cover_photo" in validated_data:
            base_64_cover_photo = validated_data.pop("base_64_cover_photo")
            validated_data.update({"cover_photo": base_64_cover_photo})
        return super().update(instance, validated_data)


class ScholarshipRequestSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(
        source="user.student_profile.full_name", read_only=True
    )
    email = serializers.CharField(source="user.email", read_only=True)
    address = serializers.CharField(
        source="user.student_profile.address", read_only=True
    )
    contact = serializers.CharField(
        source="user.student_profile.phone_number", read_only=True
    )
    scholarship_type = serializers.CharField(source="scholarship.title", read_only=True)

    class Meta:
        model = ScholarshipRequest
        fields = [
            "id",
            "user",
            "student_name",
            "email",
            "address",
            "contact",
            "parent_name",
            "parent_contact",
            "scholarship",
            "scholarship_type",
            "status",
            "created_at",
            "remarks",
        ]
        read_only_fields = ["user", "created_at", "remarks"]

    def create(self, validated_data):
        scholarship = validated_data.get("scholarship")
        user = self.context["user"]

        if not scholarship:
            raise serializers.ValidationError({"detail": "Scholarship is required."})

        if ScholarshipRequest.objects.filter(
            user=user, scholarship=scholarship
        ).exists():
            raise serializers.ValidationError(
                {"detail": "You have already applied for this scholarship."}
            )

        scholarship_request = ScholarshipRequest(**validated_data, user=user)
        scholarship_request.save()

        return scholarship_request


class ScholarshipRequestApprovalSerializer(serializers.ModelSerializer):
    class Meta:
        model = ScholarshipRequest
        fields = ["status", "remarks"]

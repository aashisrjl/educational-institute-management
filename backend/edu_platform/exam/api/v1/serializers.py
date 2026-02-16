from datetime import datetime, timedelta

import datetime_nepali
from django.db import transaction
from django.db.models import F, Q
from django.utils import timezone
from firebase_admin import messaging
from rest_framework import exceptions, serializers

from config.settings.base import MIN_SCHEDULED_RESULT_HOURS
from edu_platform.assessment.models import Question
from edu_platform.core.utils import get_or_not_found
from edu_platform.entrance.api.v1.serializers import AdmissionTestSerializer
from edu_platform.exam.api.v1.utils import update_roll_number
from edu_platform.exam.model_choices import ExamRequestStatus
from edu_platform.exam.models import (
    Exam,
    ExamAdmitCard,
    ExamAttempt,
    ExamCenter,
    ExamRequest,
    ExamSet,
    QuestionSet,
)
from edu_platform.notification.models import Device
from edu_platform.notification.utils import (
    send_notification_to_user_or_group,
    subscription_log_by_user,
)
from edu_platform.users.api.v1.serializers import UserRegisterSerializer
from edu_platform.users.models import User


class ExamCenterSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamCenter
        fields = [
            "id",
            "name",
            "code",
            "address",
        ]


class ExamSetSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamSet
        fields = ["exam", "question_set"]


class ExamSerializer(serializers.ModelSerializer):
    question_set_id = serializers.IntegerField(required=True, write_only=True)
    exam_sets = ExamSetSerializer(source="examset_set", many=True, read_only=True)
    admission_test_details = AdmissionTestSerializer(
        read_only=True, source="admission_test"
    )
    status = serializers.SerializerMethodField(read_only=True)
    question_count = serializers.SerializerMethodField(read_only=True)
    has_submitted = serializers.SerializerMethodField()
    exam_request_id = serializers.SerializerMethodField()

    class Meta:
        model = Exam
        fields = [
            "id",
            "name",
            "date",
            "start_time",
            "end_time",
            "local_date",
            "admission_test",
            "admission_test_details",
            "type",
            "exam_center",
            "is_real_time_result",
            "scheduled_result_time",
            "question_set_id",
            "batch_no",
            "exam_sets",
            "status",
            "question_count",
            "instructions",
            "has_submitted",
            "exam_request_id",
            "is_active",
        ]

        extra_kwargs = {
            "local_date": {"read_only": True},
            "admission_test": {"write_only": True},
        }
        read_only_fields = ["is_active"]

    def get_has_submitted(self, obj):
        request_user = self.context["request"].user
        submission_status = ExamAttempt.objects.filter(
            user=request_user, exam=obj, submission_time__isnull=False
        ).exists()
        return submission_status

    def get_exam_request_id(self, obj):
        request_user = self.context["request"].user
        exam_request = ExamRequest.objects.filter(exam=obj, user=request_user).first()
        if exam_request:
            return exam_request.id
        return None

    def validate_question_set_id(self, data):
        get_or_not_found(QuestionSet.objects.all(), pk=data)
        if (
            not QuestionSet.objects.prefetch_related(
                "question_set_question_set_question"
            )
            .filter(pk=data)
            .values_list("question_set_question_set_question__question", flat=True)[0]
        ):
            raise serializers.ValidationError(
                "The chosen question set does not have any questions."
            )
        return data

    def validate(self, data):
        start_time = data.get("start_time")
        end_time = data.get("end_time")
        date = data.get("date")
        scheduled_result_time = data.get("scheduled_result_time")
        is_real_time_result = data.get("is_real_time_result")
        exam_type = data.get("type")
        hour = int(MIN_SCHEDULED_RESULT_HOURS)

        if start_time and end_time:
            if start_time >= end_time:
                raise serializers.ValidationError(
                    "Start time must be ahead of end time."
                )

        if is_real_time_result:
            full_scheduled_result_datetime = datetime.combine(
                date, end_time
            ) + timedelta(hours=hour)
            scheduled_result_isoformat = full_scheduled_result_datetime.isoformat()
            data["scheduled_result_time"] = scheduled_result_isoformat

        if scheduled_result_time:
            result_threshold_time = datetime.combine(date, end_time) + timedelta(
                hours=hour
            )
            result_date = scheduled_result_time.date()
            result_time = scheduled_result_time.time()
            scheduled_result_datetime = datetime.combine(result_date, result_time)

            if scheduled_result_datetime <= result_threshold_time:
                raise serializers.ValidationError(
                    f"Scheduled result time must be at least {MIN_SCHEDULED_RESULT_HOURS} hour after end time."
                )

        if exam_type:
            if exam_type == "ph":
                data["is_real_time_result"] = False

        return data

    def get_status(self, obj):
        request_user = self.context["request"].user
        exam_request = ExamRequest.objects.filter(user=request_user, exam=obj).first()
        if exam_request:
            if exam_request.is_active:
                if exam_request.is_approved == ExamRequestStatus.APPROVED:
                    return "AP"
                elif exam_request.is_approved == ExamRequestStatus.PENDING:
                    return "P"
                else:
                    return "DE"
        return "NR"

    def get_question_count(self, obj):
        exam_set = ExamSet.objects.filter(exam=obj.id).first()
        if exam_set:
            question_set_id = exam_set.question_set.id
            question_count = Question.objects.filter(
                question_question_set_question__question_set_id=question_set_id,
                has_child=False,
            ).count()
            return question_count
        else:
            return 0

    def to_representation(self, instance):
        data = super().to_representation(instance)
        request_user = self.context["request"].user
        if request_user.role.code == "super_admin":
            data.pop("status", None)
        return data

    def create(self, validated_data):
        question_set_id = validated_data.pop("question_set_id")
        question_set_instance = QuestionSet.objects.get(id=question_set_id)

        exam_type = validated_data.get("type")

        if exam_type:
            if exam_type == "on":
                validated_data["exam_center"] = None

        exam_date = validated_data.get("date")
        updated_local_date = str(datetime_nepali.date.from_datetime_date(exam_date))
        validated_data.update({"local_date": updated_local_date})

        exam = Exam.objects.create(**validated_data)

        exam_set = ExamSet.objects.create(exam=exam, question_set=question_set_instance)
        exam_set.save()

        exam.save()
        return exam

    def update(self, instance, validated_data):
        exam_date = validated_data.get("date", None)
        if exam_date is not None:
            updated_local_date = str(datetime_nepali.date.from_datetime_date(exam_date))
            instance.local_date = updated_local_date

        question_set_id = validated_data.get("question_set_id")
        if question_set_id:
            exam_set = instance.examset_set.first()
            exam_set.question_set_id = question_set_id
            exam_set.save()

        super().update(instance, validated_data)
        return instance


class ExamAttemptSerializer(serializers.ModelSerializer):
    user_details = UserRegisterSerializer(read_only=True, source="user")
    exam_details = ExamSerializer(read_only=True, source="exam")

    class Meta:
        model = ExamAttempt
        fields = [
            "id",
            "exam",
            "exam_details",
            "user_details",
            "submission_time",
            "created_at",
        ]

        extra_kwargs = {
            "exam": {"write_only": True},
        }

    def validate(self, data):
        user = self.context["request"].user
        exam = data.get("exam")

        if self.context["request"].method == "POST":
            exam_request = ExamRequest.objects.filter(
                Q(user=user) & Q(exam=exam)
            ).first()

            if not exam_request:
                raise exceptions.ValidationError(
                    "No corresponding ExamRequest found; cannot create result."
                )

            exam_start_datetime = datetime.combine(exam.date, exam.start_time)
            if exam_start_datetime:
                if datetime.now() < exam_start_datetime:
                    raise serializers.ValidationError(
                        "Cannot create an exam attempt ahead of exam start time."
                    )

            exam_end_datetime = datetime.combine(exam.date, exam.end_time)
            if exam_end_datetime:
                if datetime.now() > exam_end_datetime:
                    raise serializers.ValidationError(
                        "Cannot create an exam attempt after exam end time."
                    )

        if self.context["request"].method == "PATCH":
            exam_attempt_id = self.context.get("exam_attempt_id")

            if exam_attempt_id:
                exam_attempt = ExamAttempt.objects.get(id=exam_attempt_id)
                if exam_attempt.submission_time is not None:
                    raise serializers.ValidationError("Exam already submitted!")
            else:
                raise serializers.ValidationError("Exam attempt does not exist!")

        return data

    def create(self, validated_data):
        user = self.context["request"].user
        exam = validated_data.get("exam")
        validated_data.pop("submission_time", None)
        exam_request = ExamRequest.objects.filter(Q(user=user) & Q(exam=exam)).first()
        exam_request.has_attempted = True
        exam_request.save()
        return ExamAttempt.objects.create(user=user, exam=exam)

    def update(self, instance, validated_data):
        instance.submission_time = timezone.now()
        instance.save()
        return instance


class ExamRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamRequest
        fields = [
            "id",
            "exam",
            "user",
            "is_approved",
            "has_attempted",
            "is_active",
            "remarks",
        ]

    def validate(self, data):
        exam = data.get("exam")
        user = data.get("user")
        if not exam:
            raise serializers.ValidationError("Exam field is required.")
        if not user:
            raise serializers.ValidationError("User field is required.")

        # Checking if the exam has already begun
        exam_date_time = timezone.make_aware(
            datetime.combine(exam.date, exam.start_time),
            timezone.get_current_timezone(),
        )
        current_date_time = timezone.localtime()

        if exam_date_time <= current_date_time:
            raise serializers.ValidationError("Exam has already begun.")
        if ExamRequest.objects.filter(user=user, exam=exam, is_active=True).exists():
            raise serializers.ValidationError(
                "User has already made the request for the given exam."
            )
        elif ExamRequest.objects.filter(
            Q(user=user)
            & Q(exam__start_time__lte=exam.end_time)
            & Q(exam__end_time__gte=exam.start_time)
            & Q(exam__date=exam.date)
            & Q(is_approved="ap")
        ).exists():
            raise serializers.ValidationError(
                "User already has an approved exam request that overlaps with the requested exam's time."
            )
        else:
            return data


class ExamRequestUpdateAttemptSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamRequest
        fields = ["has_attempted"]

    def update(self, instance, validated_data):
        instance.has_attempted = validated_data.get(
            "has_attempted", instance.has_attempted
        )
        instance.save()
        return instance


class ExamRequestApprovalSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExamRequest
        fields = ["is_approved", "remarks"]

    def validate(self, data):
        exam = self.instance.exam
        user = self.instance.user
        if data.get("is_approved"):
            is_approved = data.get("is_approved")

        # Checking if the exam has already begun
        exam_date_time = timezone.make_aware(
            datetime.combine(exam.date, exam.start_time),
            timezone.get_current_timezone(),
        )
        current_date_time = timezone.localtime()

        if (
            is_approved == ExamRequestStatus.DECLINED
            and exam_date_time <= current_date_time
        ):
            raise serializers.ValidationError("Exam has already begun.")

        if (
            ExamRequest.objects.exclude(exam=exam)
            .filter(
                Q(user=user)
                & Q(exam__start_time__lte=exam.end_time)
                & Q(exam__end_time__gte=exam.start_time)
                & Q(exam__date=exam.date)
                & Q(is_approved="ap")
            )
            .exists()
        ):
            raise serializers.ValidationError(
                "User already has an approved exam request that overlaps with the requested exam's time."
            )
        return data

    def update(self, instance, validated_data):
        exam = Exam.objects.get(id=instance.exam_id)
        user = User.objects.get(id=instance.user_id)
        remarks = validated_data.get("remarks")

        admit_card_exists = ExamAdmitCard.objects.filter(exam=exam, user=user).exists()

        # Delete the admit card instance when the student's request status is changed from approved to declined
        if (
            instance.is_approved == ExamRequestStatus.APPROVED
            and validated_data.get("is_approved") == "de"
            and admit_card_exists
        ):
            ExamAdmitCard.objects.filter(
                exam=exam, user=user, exam_request=instance
            ).delete()

        instance.is_approved = validated_data.get("is_approved")
        instance.updated_by = validated_data.get("updated_by")
        instance.remarks = remarks
        instance.save()

        if instance.is_approved == "ap":
            tokens = list(
                Device.objects.filter(user=user).values_list("token", flat=True)
            )
            if not tokens:
                tokens = "empty_token"

            messaging.subscribe_to_topic(tokens, f"exam_{exam.id}")
            messaging.subscribe_to_topic(tokens, f"result_{exam.id}")
            subscription_log_by_user([f"exam_{exam.id}", f"result_{exam.id}"], user)

        if instance.is_approved == "ap" and not admit_card_exists:
            latest_roll_no = (
                ExamAdmitCard.objects.order_by("-created_at")
                .values_list("roll_no", flat=True)
                .first()
            )

            local_date_list = exam.local_date.split("-")
            local_date_year = local_date_list[0]
            updated_roll_no = update_roll_number(
                latest_roll_no, exam.batch_no, local_date_year
            )

            ExamAdmitCard.objects.create(
                exam=exam, user=user, roll_no=updated_roll_no, exam_request=instance
            )
        return instance


class ExamRequestBulkApprovalSerializer(serializers.ModelSerializer):
    id = serializers.ListField(
        child=serializers.IntegerField(), required=True, write_only=True
    )

    class Meta:
        model = ExamRequest
        fields = ["id", "is_approved"]

    def validate_id(self, data):
        missing_ids = []
        for id in data:
            if not ExamRequest.objects.filter(id=id).exists():
                missing_ids.append(id)
        if missing_ids:
            raise serializers.ValidationError(
                f"The following exam request, {missing_ids} not in the database."
            )
        return data

    def validate(self, data):
        exam_request_ids = data.get("id")
        is_approved = data.get("is_approved")

        if is_approved:
            check_overlapping_requests = ExamRequest.objects.filter(
                id__in=exam_request_ids
            ).filter(
                Q(exam__start_time__lte=F("exam__end_time"))
                & Q(exam__end_time__gte=F("exam__start_time"))
                & Q(exam__date=F("exam__date"))
                & Q(is_approved="ap")
            )

            if check_overlapping_requests.exists():
                overlapping_users = check_overlapping_requests.values_list(
                    "user__email", flat=True
                ).distinct()
                raise serializers.ValidationError(
                    f"The following users have overlapping approved exam requests: {', '.join(overlapping_users)}."
                )

        return data

    @transaction.atomic
    def update(self, *args, **kwargs):
        ids = self.validated_data["id"]
        is_approved = self.validated_data["is_approved"]

        # Bulk update the exam requests
        exam_requests = ExamRequest.objects.filter(id__in=ids)
        admit_cards_to_create = []

        if is_approved == "ap":
            latest_roll_no = (
                ExamAdmitCard.objects.order_by("-created_at")
                .values_list("roll_no", flat=True)
                .first()
            )
            for exam_request in exam_requests:
                exam = exam_request.exam
                user = exam_request.user
                tokens = list(
                    Device.objects.filter(user=user).values_list("token", flat=True)
                )
                if not tokens:
                    tokens = "empty_token"
                messaging.subscribe_to_topic(tokens, f"exam_{exam.id}")
                messaging.subscribe_to_topic(tokens, f"result_{exam.id}")
                subscription_log_by_user(
                    topics=[f"exam_{exam.id}", f"result_{exam.id}"], user=user
                )
                send_notification_to_user_or_group(
                    user_id=user.id,
                    title="Exam approval",
                    body=f"Exam request for {exam_request.exam.name} has been "
                    "approved",
                )
                admit_card_exists = ExamAdmitCard.objects.filter(
                    exam=exam, user=user
                ).exists()

                if not admit_card_exists:
                    local_date_list = exam.local_date.split("-")
                    local_date_year = local_date_list[0]
                    updated_roll_no = update_roll_number(
                        latest_roll_no, exam.batch_no, local_date_year
                    )
                    latest_roll_no = updated_roll_no

                    admit_cards_to_create.append(
                        ExamAdmitCard(
                            exam=exam,
                            user=user,
                            roll_no=updated_roll_no,
                            exam_request=exam_request,
                        )
                    )

            ExamAdmitCard.objects.bulk_create(admit_cards_to_create)
        exam_requests.update(is_approved=is_approved)

        return exam_requests


class ExamStudentListSerializer(serializers.ModelSerializer):
    question_set_id = serializers.IntegerField(required=True, write_only=True)
    exam_sets = ExamSetSerializer(source="examset_set", many=True, read_only=True)
    admission_test_details = AdmissionTestSerializer(
        read_only=True, source="admission_test"
    )
    question_count = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Exam
        fields = [
            "id",
            "name",
            "date",
            "start_time",
            "end_time",
            "local_date",
            "admission_test_details",
            "type",
            "exam_center",
            "is_real_time_result",
            "scheduled_result_time",
            "question_set_id",
            "batch_no",
            "exam_sets",
            "question_count",
            "instructions",
            "is_active",
        ]

        extra_kwargs = {
            "local_date": {"read_only": True},
        }
        read_only_fields = ["is_active"]

    def get_question_count(self, obj):
        exam_set = ExamSet.objects.filter(exam=obj.id).first()
        if exam_set:
            question_set_id = exam_set.question_set.id
            question_count = Question.objects.filter(
                question_question_set_question__question_set_id=question_set_id,
                has_child=False,
            ).count()
            return question_count
        else:
            return 0

import random

from django.contrib.auth import authenticate
from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone
from drf_recaptcha.fields import ReCaptchaV2Field
from rest_framework import exceptions, serializers
from rest_framework_simplejwt.exceptions import (
    InvalidToken,
    TokenBackendError,
    TokenError,
)
from rest_framework_simplejwt.serializers import (
    TokenObtainPairSerializer,
    TokenRefreshSerializer,
)
from rest_framework_simplejwt.tokens import RefreshToken

from edu_platform.common.utils import generate_password
from edu_platform.core.exceptions import UnverifiedEmail
from edu_platform.student.models import StudentProfile
from edu_platform.users.model_choices import WorkSpaceChoices
from edu_platform.users.models import Module, Role, RoleModulePermission, User
from edu_platform.users.tasks import send_reset_password_email, send_reset_password_sms
from edu_platform.users.utils import generate_otp, password_validator


class UserRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(required=True, min_length=8, write_only=True)
    confirm_password = serializers.CharField(
        required=True, min_length=8, write_only=True
    )

    class Meta:
        model = User
        fields = (
            "email",
            "password",
            "confirm_password",
        )

    def validate_password(self, value):
        try:
            password_validator(value)
        except ValidationError as e:
            raise serializers.ValidationError(e.messages)
        return value

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise exceptions.ValidationError("User already exists.")
        return value

    def validate(self, data):
        validated_data = super().validate(data)
        if validated_data["password"] != validated_data["confirm_password"]:
            raise exceptions.ValidationError(
                {"password": ["Password fields didn't match."]}
            )
        return validated_data

    def create(self, validated_data):
        student_role = Role.objects.get(code="student")
        validated_data.pop("confirm_password")
        validated_data.update({"is_active": False})
        user = User.objects.create_student(**validated_data)
        user.role = student_role
        user.save()
        return user


class PasswordChangeSerializer(serializers.ModelSerializer):
    old_password = serializers.CharField(required=True, write_only=True)
    new_password = serializers.CharField(required=True, min_length=8, write_only=True)
    confirm_new_password = serializers.CharField(
        required=True, min_length=8, write_only=True
    )

    class Meta:
        model = User
        fields = ["old_password", "new_password", "confirm_new_password"]

    def validate_new_password(self, value):
        try:
            password_validator(value)
        except ValidationError as e:
            raise serializers.ValidationError(e.messages)
        return value

    def validate_old_password(self, value):
        user = self.context["request"].user
        if not user.check_password(value):
            raise exceptions.ValidationError("Old password is not correct.")
        return value

    def validate(self, data):
        validated_data = super().validate(data)
        if validated_data["new_password"] != validated_data["confirm_new_password"]:
            raise exceptions.ValidationError(
                {"_new_password": "Password fields didn't match."}
            )
        return validated_data

    def update(self, instance, validated_data):
        new_password = validated_data["new_password"]
        instance.set_password(new_password)
        instance.save()
        return instance


class UserLoginSerializer(TokenObtainPairSerializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    class Meta:
        fields = ("email", "password")

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["email"] = user.email
        token["role"] = user.role.workspace
        return token

    def validate(self, attrs):
        user = authenticate(**attrs)
        if not user:
            raise exceptions.AuthenticationFailed
        if not user.email_verified:
            raise UnverifiedEmail
        if not user.is_active:
            raise exceptions.ValidationError({"message": ["Account not activated."]})
        user.last_login = timezone.now()
        user.save()
        refresh = self.get_token(user)
        response = {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
        }
        return response


class SendVerificationMailSerializer(serializers.Serializer):
    email = serializers.EmailField()

    class Meta:
        fields = ("email",)

    def validate_email(self, value):
        user = User.objects.filter(email=value)
        if not user:
            return None
        if user.first().email_verified:
            raise exceptions.ValidationError("Email already verified.")
        return value

    def send_verification_mail(self, email):
        email = email.strip().lower()
        user = User.objects.get(email=email)
        otp = str(random.randint(100000, 999999)).strip()
        cache.set(f"{email}-otp", otp, timeout=300)
        send_reset_password_email.delay(user, otp)
        return
        # request = self.context["request"]
        # user = User.objects.get(email=self.validated_data["email"])
        # current_site_domain = get_current_site(request).domain
        # send_verification_email.delay(current_site_domain, user.id)
        # return


class RequestPasswordResetSerializer(serializers.Serializer):
    email = serializers.EmailField(required=True)

    class Meta:
        fields = ("email",)

    def validate_email(self, value):
        try:
            User.objects.get(email=value)
        except User.DoesNotExist:
            raise ValidationError("This email has not been registered.")

        # if user.role.workspace == WorkSpaceChoices.SUPER_ADMIN:
        #     raise serializers.ValidationError(
        #         "Unauthenticaed Email: User must not be super admin!"
        #     )
        return value

    def validate(self, attrs):
        validated_data = super().validate(attrs)
        email = validated_data["email"]
        user = User.objects.get(email=email)

        otp = str(random.randint(100000, 999999))

        self.send_reset_password_email(email, otp)
        # send sms only to student users
        if user.role.WORKSPACE_CHOICES == WorkSpaceChoices.STUDENT:
            self.send_reset_password_sms(user.phone_number, otp)

        return validated_data

    def send_reset_password_email(self, email, otp):
        cache.set(f"{email}-otp", otp, timeout=300)
        send_reset_password_email.delay(email, otp)
        return

    def send_reset_password_sms(self, phone_number, otp):
        cache.set(f"{phone_number}-otp", otp, timeout=300)
        send_reset_password_sms.delay(phone_number, otp)
        return


class VerifyOTPSerializer(serializers.Serializer):
    email = serializers.EmailField()
    otp = serializers.CharField(max_length=10)

    def save(self, **kwargs):
        email = self.validated_data["email"]
        otp = self.validated_data["otp"]

        cached_otp = cache.get(f"{email}-otp")

        if cached_otp is None or cached_otp != otp:
            raise serializers.ValidationError({"otp": ["Invalid email OTP."]})

        user = User.objects.get(email=email)
        if user.email_verified is False:
            user.email_verified = True
            user.is_active = True
            user.save()

        return self.validated_data


class ResetPasswordSerializer(serializers.Serializer):
    email = serializers.CharField(write_only=True, required=True)
    otp = serializers.CharField(required=True)
    new_password = serializers.CharField(write_only=True, min_length=8, required=True)
    confirm_new_password = serializers.CharField(
        write_only=True, min_length=8, required=True
    )

    def validate_email(self, value):
        if not User.objects.filter(email=value).exists():
            raise exceptions.ValidationError("This email has not been registered.")
        return value

    def validate_new_password(self, value):
        try:
            password_validator(value)
        except ValidationError:
            raise exceptions.ValidationError("Please use a stronger password.")
        return value

    def validate(self, data):
        validated_data = super().validate(data)
        if validated_data["new_password"] != validated_data["confirm_new_password"]:
            raise exceptions.ValidationError(
                {"confirm_new_password": "Password fields didn't match."}
            )

        otp = validated_data["otp"]
        email = validated_data["email"]

        cached_otp = cache.get(f"{email}-otp")

        if cached_otp is None or cached_otp != otp:
            raise serializers.ValidationError("The OTP is invalid.")

        cache.delete(f"{email}-otp")
        return validated_data

    def save(self, **kwargs):
        new_password = self.validated_data.get("new_password")
        user = User.objects.get(email=self.validated_data.get("email"))
        user.set_password(new_password)
        user.save()
        return True


class CustomTokenRefreshSerializer(TokenRefreshSerializer):
    def validate(self, attrs):
        refresh_token = attrs["refresh"]
        try:
            refresh = RefreshToken(refresh_token)
        except (TokenError, TokenBackendError):
            raise InvalidToken

        user_id = refresh.payload.get("user_id")

        if user_id:
            user = User.objects.filter(id=user_id).first()
            if not user:
                raise exceptions.NotFound("User not found.")
            if not user.is_active:
                raise exceptions.AuthenticationFailed("User is not active.")
        return super().validate(attrs)


class ResendOTPSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def create(self, validated_data):
        email = validated_data["email"]
        try:
            student = StudentProfile.objects.get(user__email=email)
            phone_number = student.phone_number
        except StudentProfile.DoesNotExist:
            raise serializers.ValidationError(
                "Student profile does not exist for the provided email."
            )

        # Generate new OTP
        otp = generate_otp(email, phone_number)

        return validated_data, otp


class ReCaptchaSerializer(serializers.Serializer):
    recaptcha = ReCaptchaV2Field(required=False)


class RoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Role
        fields = "__all__"


class ModuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Module
        fields = "__all__"


class RoleModulePermissionSerializer(serializers.ModelSerializer):
    role_code = serializers.CharField(read_only=True, source="role.code")
    module_name = serializers.CharField(read_only=True, source="module.name")
    module_code = serializers.CharField(read_only=True, source="module.code")

    class Meta:
        model = RoleModulePermission
        fields = [
            "id",
            "role",
            "role_code",
            "module",
            "module_name",
            "module_code",
            "permissions",
        ]


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = "__all__"


class InternalUserSerializer(serializers.ModelSerializer):
    role_name = serializers.CharField(read_only=True, source="role.name")
    role_code = serializers.CharField(read_only=True, source="role.code")

    class Meta:
        model = User
        fields = ("id", "email", "role", "role_name", "role_code", "is_active")

    def validate(self, data):
        validated_data = super().validate(data)
        return validated_data

    @transaction.atomic
    def create(self, validated_data):
        validated_data.update({"is_active": False})

        email = validated_data.get("email")
        generated_password = generate_password(email)

        user = User.objects.create(**validated_data)
        user.email_verified = True
        user.is_active = True
        user.set_password(generated_password)
        user.save()
        return user


class InternalUserResetPasswordSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["email"]
        read_only_fields = ["email"]

    def update(self, instance, validated_data):
        email = instance.email
        generated_password = generate_password(email)
        instance.set_password(generated_password)
        instance.save()
        return instance

from django.core.management.base import BaseCommand

from edu_platform.users.models import User


class Command(BaseCommand):
    help = "Update users with school type to role_id 3 (School)"

    def handle(self, *args, **kwargs):
        # List of school-type user emails
        school_emails = [
            "school@yopmail.com",
            "schooluser@gmail.com",
            "helpclaim@gmail.com",
            "rayanspire@gmail.com",
            "stha.binod10@yopmail.com",
            "school-101@mailsac.com",
        ]

        # Fetch and update users
        users = User.objects.filter(email__in=school_emails)
        users.update(role_id=3)

        self.stdout.write(
            self.style.SUCCESS(
                "Successfully updated school users to role_id 3 (School)."
            )
        )

from django.core.management.base import BaseCommand

from edu_platform.users.models import User


class Command(BaseCommand):
    help = "Update users with admin type to role_id 1 (Admin)"

    def handle(self, *args, **kwargs):
        users = User.objects.filter(email="superadmin@gmail.com")
        users.update(role_id=1)

        self.stdout.write(
            self.style.SUCCESS("Successfully updated admin users to role_id 1 (Admin).")
        )

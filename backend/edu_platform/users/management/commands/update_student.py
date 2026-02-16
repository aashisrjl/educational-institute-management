import os

import pandas as pd
from django.conf import settings
from django.core.management.base import BaseCommand

from edu_platform.users.models import User


class Command(BaseCommand):
    help = "Update users with type 'student' to have role_id 4"

    def handle(self, *args, **kwargs):
        student_role_id = 4
        file_path = os.path.join(settings.APPS_DIR, "static/roles/student_emails.csv")
        df = pd.read_csv(file_path)
        email_list = df["email"].to_list()

        # Update users with the specified emails
        users = User.objects.filter(email__in=email_list)
        users.update(role=student_role_id)

        self.stdout.write(self.style.SUCCESS("users have been updated to role_id 4"))

import csv
import os

from django.conf import settings
from django.core.management.base import BaseCommand

from edu_platform.users.models import Role


class Command(BaseCommand):
    help = "Populate Roles Table"

    def handle(self, *args, **options):
        with open(
            os.path.join(settings.APPS_DIR, "static/roles/user_roles.csv")
        ) as file:
            reader = csv.reader(file)
            next(reader)  # skip first line
            for row in reader:
                Role.objects.get_or_create(
                    name=row[0],
                    code=row[1],
                    workspace=row[2],
                )
            self.stdout.write("Roles successfully created")

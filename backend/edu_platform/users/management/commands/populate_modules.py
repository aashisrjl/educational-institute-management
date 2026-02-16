import csv
import os

from django.conf import settings
from django.core.management.base import BaseCommand

from edu_platform.users.models import Module


class Command(BaseCommand):
    help = "Populate Modules Table"

    def handle(self, *args, **options):
        with open(os.path.join(settings.APPS_DIR, "static/roles/modules.csv")) as file:
            reader = csv.reader(file)
            next(reader)  # skip first line
            for row in reader:
                permissions_list = row[2].split(",")
                Module.objects.get_or_create(
                    name=row[0],
                    code=row[1],
                    available_permissions=permissions_list,
                )
            self.stdout.write("Modules successfully created")

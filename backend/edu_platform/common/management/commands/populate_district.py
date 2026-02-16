import csv
import os

from django.conf import settings
from django.core.management.base import BaseCommand

from edu_platform.common.models import District, Province


class Command(BaseCommand):
    help = "Create Districts to the database table from csv file"

    def handle(self, *args, **options):
        with open(
            os.path.join(settings.APPS_DIR, "static/location/district.csv")
        ) as file:
            reader = csv.reader(file)
            next(reader)  # skip first line
            for row in reader:
                District.objects.get_or_create(
                    name_en=row[0],
                    name_np=row[1],
                    province=Province.objects.get(province_number=row[3]),
                )
            self.stdout.write("Districts successfully created")

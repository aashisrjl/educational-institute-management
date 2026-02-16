import csv
import os

from django.conf import settings
from django.core.management.base import BaseCommand

from edu_platform.common.models import Province


class Command(BaseCommand):
    help = "Populate Province model from csv file."

    def handle(self, *args, **options):
        with open(
            os.path.join(settings.APPS_DIR, "static/location/province.csv")
        ) as file:
            reader = csv.reader(file)
            next(reader)  # skip first line
            for row in reader:
                Province.objects.get_or_create(
                    name_en=row[0],
                    province_code=row[1],
                    province_number=row[2],
                    name_np=row[3],
                )
            self.stdout.write("Provinces successfully created")

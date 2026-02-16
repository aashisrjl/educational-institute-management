from django.core.management.base import BaseCommand

from edu_platform.student.models import EducationLevel


class Command(BaseCommand):
    help = "Populate the EducationLevel table"

    def handle(self, *args, **kwargs):
        data = [
            {"name": "Secondary Level Education"},
            {"name": "Higher Secondary Education(+2)"},
            {"name": "Undergraduate (Bachelor's Degree)"},
            {"name": "Graduate Level (Master's Degree)"},
        ]

        for item in data:
            EducationLevel.objects.create(**item)

        self.stdout.write(
            self.style.SUCCESS("Successfully populated the EducationLevel table")
        )

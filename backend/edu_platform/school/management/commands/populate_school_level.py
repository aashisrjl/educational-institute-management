from django.core.management.base import BaseCommand

from edu_platform.school.models import SchoolLevel

SCHOOL_LEVELS = {}


class Command(BaseCommand):
    help = "Populates SchoolLevel model with predefined school levels."

    def handle(self, *args, **kwargs):
        data = [
            {"level": "Pre-Primary Level"},
            {"level": "Primary Level (Grades 1-5)"},
            {"level": "Lower Secondary Level (Grades 6-8)"},
            {"level": "Secondary Level (Grades 9-10)"},
            {"level": "Higher Secondary Level (Grades 11-12)"},
        ]

        for item in data:
            SchoolLevel.objects.create(**item)

        self.stdout.write(
            self.style.SUCCESS("Successfully populated the SchoolLevel model.")
        )

import re

from django.core.management.base import BaseCommand
from django.utils.text import slugify

from edu_platform.student.models import EducationLevel


class Command(BaseCommand):
    help = "Slugifies the name field of all Education Level instances and saves it to the slug field."

    def handle(self, *args, **kwargs):
        edu_level_qs = EducationLevel.objects.all()
        for edu_level in edu_level_qs:
            processed_name = re.sub(r"\(.*?\)", "", edu_level.name)
            edu_level.slug = slugify(processed_name.strip())
            edu_level.save()
        self.stdout.write(
            self.style.SUCCESS("Slug fields populated of education levels.")
        )

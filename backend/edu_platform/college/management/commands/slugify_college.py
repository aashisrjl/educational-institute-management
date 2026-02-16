from django.core.management.base import BaseCommand
from django.utils.text import slugify

from edu_platform.college.models import College


class Command(BaseCommand):
    help = "Slugifies the name field of all College instances and saves it to the slug field."

    def handle(self, *args, **kwargs):
        colleges = College.objects.all()
        for college in colleges:
            college.slug = slugify(college.name)
            college.save()
        self.stdout.write(self.style.SUCCESS("Slug fields populated of colleges."))

from django.core.management.base import BaseCommand
from django.utils.text import slugify

from edu_platform.university.models import University


class Command(BaseCommand):
    help = "Slugifies the name field of all University instances and saves it to the slug field."

    def handle(self, *args, **kwargs):
        universities = University.objects.all()
        for university in universities:
            university.slug = slugify(university.name)
            university.save()
        self.stdout.write(self.style.SUCCESS("Slug fields populated of universities."))

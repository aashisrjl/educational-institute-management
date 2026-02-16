from django.core.management.base import BaseCommand
from django.utils.text import slugify

from edu_platform.school.models import School


class Command(BaseCommand):
    help = "Slugifies the name field of all School instances and saves it to the slug field."

    def handle(self, *args, **kwargs):
        schools = School.objects.all()
        for school in schools:
            school.slug = slugify(school.name)
            school.save()
        self.stdout.write(self.style.SUCCESS("Slug fields populated of schools."))

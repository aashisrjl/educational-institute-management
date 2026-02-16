from django.core.management.base import BaseCommand
from django.utils.text import slugify

from edu_platform.course.models import Course


class Command(BaseCommand):
    help = "Slugifies the name field of all Course instances and saves it to the slug field."

    def handle(self, *args, **kwargs):
        courses = Course.objects.all()
        for course in courses:
            course_slug = slugify(
                f"{course.name} {course.code} {course.university.name}"
            )
            course.slug = course_slug
            course.save()
        self.stdout.write(self.style.SUCCESS("Slug fields populated of courses."))

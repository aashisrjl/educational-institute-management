from django.core.management.base import BaseCommand

from edu_platform.common.models import ContentHeader

HEADER_LISTS_BY_CATEGORY = {
    "college": [
        ("info", "Info"),
        ("course_fees", "Course and Fees"),
        ("article", "News and Articles"),
        ("scholarship", "Scholarships"),
        ("gallery", "Gallery"),
        ("FAQ", "FAQ"),
        ("QNA", "QNA"),
        ("rating", "Rating"),
    ],
    "university": [
        ("info", "Info"),
        ("course_fees", "Course and Fees"),
        ("quick_facts", "Quick Facts"),
        ("article", "News and Articles"),
        ("gallery", "Gallery"),
        ("FAQ", "FAQ"),
        ("QNA", "QNA"),
        ("rating", "Rating"),
    ],
    "school": [
        ("info", "Info"),
        ("program", "Program"),
        ("admission", "Admission"),
        ("scholarship", "Scholarships"),
        ("article", "News and Articles"),
        ("location", "Location"),
        ("gallery", "Gallery"),
    ],
    "admission_test": [
        ("info", "Info"),
        ("courses", "Courses"),
        ("live_classes", "Live Classes"),
        ("audio_video", "Audio and Video"),
        ("question_solution", "Question and Solution"),
        ("syllabus", "Syllabus"),
        ("notes", "Notes"),
        ("books", "Books"),
    ],
    "lms_course": [
        ("info", "Info"),
        ("courses", "Courses"),
        ("live_classes", "Live Classes"),
        ("audio_video", "Audio and Video"),
        ("question_solution", "Question and Solution"),
        ("syllabus", "Syllabus"),
        ("notes", "Notes"),
        ("books", "Books"),
    ],
}


class Command(BaseCommand):
    help = "Populate ContentHeader table with predefined headers and categories"

    def handle(self, *args, **options):
        headers_created = 0
        for category, headers in HEADER_LISTS_BY_CATEGORY.items():
            for header_code, header_value in headers:
                if not ContentHeader.objects.filter(
                    header_code=header_code, header_category=category
                ).exists():
                    ContentHeader.objects.create(
                        header_code=header_code,
                        header_category=category,
                    )
                    headers_created += 1
                    self.stdout.write(
                        self.style.SUCCESS(
                            f"Successfully created header: {header_code} for category: {category}"
                        )
                    )
        self.stdout.write(
            self.style.SUCCESS(f"Total headers created: {headers_created}")
        )

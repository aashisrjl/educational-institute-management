from django.db.models import TextChoices


class ReportTypeChoices(TextChoices):
    SCAM = "Scam"
    ABUSE = "Abuse"
    SPAM = "Spam"
    OTHER = "Other"

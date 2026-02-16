from django.db import models


class ArtifactChoices(models.TextChoices):
    VIDEO = "video", "Video"
    AUDIO = "audio", "Audio"
    BOOK = "book", "Book"
    QUESTIONSETSOLUTION = "qs_soln", "Question Set Solution"

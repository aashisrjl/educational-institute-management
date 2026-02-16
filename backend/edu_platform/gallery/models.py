from django.db import models

from edu_platform.core.models import EntityBase


class Gallery(EntityBase):
    """
    Model to represent a gallery with images and descriptions.
    """

    image = models.ImageField(upload_to="gallery_images/")
    title = models.CharField(max_length=20)
    description = models.TextField(null=True, blank=True)
    status = models.BooleanField(default=True)

    class Meta:
        verbose_name = "Gallery"
        verbose_name_plural = "Galleries"
        ordering = ["-id"]

    def __str__(self):
        return self.title

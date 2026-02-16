from django.db import models


class TimeStampAbstractModel(models.Model):
    """Inherit from this class to add timestamp fields in the model class"""

    created_at = models.DateTimeField(auto_now_add=True)
    """datetime: date on which the instance is created."""
    updated_at = models.DateTimeField(auto_now=True)
    """datetime: date on which the instance is updated."""

    class Meta:
        abstract = True


class UserCreatedUpdatedBy(TimeStampAbstractModel):
    """Inherit from this class to add created_by and updated_by fields in the model class"""

    created_by = models.ForeignKey(
        "users.User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="%(app_label)s_%(class)s_created_by",
    )
    """Foreign key to user who created the model instance."""
    updated_by = models.ForeignKey(
        "users.User",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="%(app_label)s_%(class)s_updated_by",
    )
    """Foreign key to user who updated the model instance."""

    class Meta:
        abstract = True


class EntityBase(models.Model):
    entity_id = models.IntegerField()
    entity_type = models.CharField(max_length=30)

    class Meta:
        abstract = True


class Tags(TimeStampAbstractModel):
    name = models.CharField(max_length=50)
    is_deleted = models.BooleanField(default=False)

    def __str__(self):
        return self.name


class AppVersion(TimeStampAbstractModel):
    version_name = models.CharField(max_length=10)
    version_number = models.DecimalField(max_digits=4, decimal_places=2)
    platform = models.CharField(max_length=20)
    is_hard_update = models.BooleanField(default=False)
    current_version = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.version_name }  {self.platform}"

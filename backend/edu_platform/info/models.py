from django.db import models


class ContactUs(models.Model):
    """Model to store contact information."""
    
    heading = models.CharField(max_length=100)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Contact Us"
        verbose_name_plural = "Contact Us"
        ordering = ['id']
    
    def __str__(self):
        return f"{self.heading}: {self.description}"


class MapLocation(models.Model):
    """Model to store map location coordinates."""
    
    longitude = models.CharField(max_length=20)
    latitude = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Map Location"
        verbose_name_plural = "Map Locations"
        ordering = ['id']
    
    def __str__(self):
        return f"Location: {self.latitude}, {self.longitude}"


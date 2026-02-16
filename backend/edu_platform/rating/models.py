from django.db import models

from edu_platform.core.models import EntityBase
from edu_platform.users.models import User


class UserRating(EntityBase):
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="userrating_user"
    )
    academic_rating = models.DecimalField(max_digits=3, decimal_places=1)
    social_life = models.DecimalField(max_digits=3, decimal_places=1)
    infrastructure = models.DecimalField(max_digits=3, decimal_places=1)
    accommodation = models.DecimalField(max_digits=3, decimal_places=1)
    placement = models.DecimalField(max_digits=3, decimal_places=1)
    faculty = models.DecimalField(max_digits=3, decimal_places=1)

    def __str__(self):
        return f"User {self.user_id} Rating for {self.entity_type} {self.entity_id}"

    @property
    def average_rating(self):
        """
        Calculate the average rating across all categories for this rating instance.

        Returns:
            float: The average rating value.
        """
        total = (
            self.academic_rating
            + self.social_life
            + self.infrastructure
            + self.accommodation
            + self.placement
            + self.faculty
        )
        return total / 6

    @property
    def category_averages(self):
        """
        Get the individual ratings for each category.

        Returns:
            dict: A dictionary containing the ratings for each category.
        """
        return {
            "academic_rating": self.academic_rating,
            "social_life": self.social_life,
            "infrastructure": self.infrastructure,
            "accommodation": self.accommodation,
            "placement": self.placement,
            "faculty": self.faculty,
        }

    @staticmethod
    def all_category_averages(entity_type, entity_id):
        """
        Calculate the average rating for each category across all ratings for a given entity.

        Args:
            entity_type (str): The type of the entity being rated.
            entity_id (int): The ID of the entity being rated.

        Returns:
            dict: A dictionary containing the average rating for each category.
        """
        ratings = UserRating.objects.filter(
            entity_type=entity_type, entity_id=entity_id
        )
        total_ratings = 0
        category_sums = {
            "academic_rating": 0,
            "social_life": 0,
            "infrastructure": 0,
            "accommodation": 0,
            "placement": 0,
            "faculty": 0,
        }

        for rating in ratings:
            total_ratings += 1
            category_sums["academic_rating"] += rating.academic_rating
            category_sums["social_life"] += rating.social_life
            category_sums["infrastructure"] += rating.infrastructure
            category_sums["accommodation"] += rating.accommodation
            category_sums["placement"] += rating.placement
            category_sums["faculty"] += rating.faculty

        category_averages = {
            category: round(total / total_ratings, 1) if total_ratings else 0
            for category, total in category_sums.items()
        }

        return {
            "category_averages": category_averages,
        }

    @staticmethod
    def overall_average(entity_type, entity_id):
        """
        Calculate the overall average rating for a given entity.

        Args:
            entity_type (str): The type of the entity being rated.
            entity_id (int): The ID of the entity being rated.

        Returns:
            float: The overall average rating.
        """
        ratings = UserRating.objects.filter(
            entity_type=entity_type, entity_id=entity_id
        )
        total_ratings = 0
        total_sum = 0

        for rating in ratings:
            total_sum += rating.average_rating
            total_ratings += 1

        overall_average = total_sum / total_ratings if total_ratings else 0

        return round(overall_average, 1)

    @staticmethod
    def rating_percentages(entity_type, entity_id):
        """
        Calculate the percentage distribution of rating values for a given entity.

        Args:
            entity_type (str): The type of the entity being rated.
            entity_id (int): The ID of the entity being rated.

        Returns:
            dict: A dictionary containing the percentage distribution of each rating value.
        """
        rating_counts = {"5": 0, "4": 0, "3": 0, "2": 0, "1": 0}
        total_ratings = 0
        ratings = UserRating.objects.filter(
            entity_type=entity_type, entity_id=entity_id
        )

        for rating in ratings:
            for value in [
                rating.academic_rating,
                rating.social_life,
                rating.infrastructure,
                rating.accommodation,
                rating.placement,
                rating.faculty,
            ]:
                value_int = int(
                    value
                )  # Convert floating-point to integer by truncation
                value_str = str(value_int)
                if value_str in rating_counts:
                    rating_counts[value_str] += 1
                    total_ratings += 1

        rating_percentages = {
            rating: round((count / total_ratings if total_ratings else 0) * 100, 1)
            for rating, count in rating_counts.items()
        }
        return rating_percentages

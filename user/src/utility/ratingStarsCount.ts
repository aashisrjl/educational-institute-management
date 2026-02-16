export const ratingStarsCount = ({
  totalStars = 5,
  percentage,
}: {
  totalStars: number;
  percentage: number;
}) => {
  const starsCount = (Math.round(percentage) * totalStars) / 100;
  return starsCount;
};

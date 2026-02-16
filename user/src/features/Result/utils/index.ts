export const resultText = (
  score: number,
  totalScore: number,
  passmark: number,
) => {
  const percentage = (score / totalScore) * 100;
  const text = {
    fail: `Unfortunately, you did not pass this time. Your score is ${score} out of ${totalScore}. Don't be discouraged; use this as a learning experience and strive to improve. We believe in your potential and know you can achieve better results next time.`,
    pass: `Well done! You have passed with a score of ${score} out of ${totalScore}. This is a great accomplishment. Keep up the good work and continue to build on this success!`,
    average: `Great job! Your score of ${score} out of ${totalScore} places you in the average range. This shows solid understanding and effort. With a bit more dedication, you can reach even higher scores. Keep pushing forward!`,
    outstanding: `Exceptional performance! You have scored ${score} out of ${totalScore}, which is truly outstanding. Your hard work and dedication have paid off brilliantly. Keep up the excellent work and continue to aim high!`,
  };

  if (score >= passmark) {
    if (percentage >= 85) {
      return text.outstanding;
    } else if (percentage >= 65) {
      return text.average;
    } else {
      return text.pass;
    }
  }
  return text.fail;
};

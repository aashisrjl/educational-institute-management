export const groupQuestions = (questions: any) => {
  // Create an empty object to store the grouped arrays
  const groupedQuestions: { [key: string]: any } = {};
  // Iterate over each question object
  questions.forEach((question: any) => {
    const bankName =
      question?.parent?.parent_content || new Date().getTime() + Math.random();
    // Check if the question name is already a key in the groupedQuestions object
    if (Object.prototype.hasOwnProperty.call(groupedQuestions, bankName)) {
      // If the question name already exists, push the question to its corresponding array
      groupedQuestions[bankName].push(question);
    } else {
      // If the question name doesn't exist, create a new array and assign it to the question name key
      groupedQuestions[bankName] = [question];
    }
  });

  // Convert the groupedQuestions object into an array of arrays
  const groupedQuestionsArray = Object.values(groupedQuestions);
  return groupedQuestionsArray;
};

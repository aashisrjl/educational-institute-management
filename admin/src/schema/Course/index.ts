import * as Yup from "yup";
export const getCourseSchema = () => {
  return Yup.object({
    name: Yup.string().required("Course Name is required."),
    description: Yup.string().required("Description is required."),
    total_questions: Yup.number()
      .required("Total questions is required")
      .typeError("Enter valid number."),
    deduction_mark: Yup.number()
      .required("Negative marking is required")
      .typeError("Enter valid number."),
    time_limit: Yup.number()
      .required("Value for time_limit is required")
      .typeError("Enter valid number."),
  });
};

import * as Yup from "yup";
export const getNonQuestionnaireSchmema = () => {
  return Yup.object().shape({
    name: Yup.string().required("This field is required."),
    description: Yup.string().required("This field is required."),
    course_link: Yup.string()
      .required("This field is required")
      .url("Please enter a valid url"),
  });
};

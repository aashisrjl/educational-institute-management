import * as Yup from "yup";
export const getModalSetSchema = (little: boolean) => {
  return Yup.object({
    name: Yup.string()
      .required("This field is required.")
      .max(100, "Please enter less than 100 characters."),
    verbalAbility: Yup.string().required("This field is required."),
    quantitiveAbility: Yup.string().required("This field is required."),
    logicalReasoning: little
      ? Yup.string()
      : Yup.string().required("This field is required."),
    generalAwareness: little
      ? Yup.string()
      : Yup.string().required("This field is required."),
  });
};

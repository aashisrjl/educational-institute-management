// TODO: this can be made same as QUESTIONVIEWForm
import * as Yup from "yup";

export const getQestionUploadFormSchema = ({
  encodedCourse,
  encodedSubject,
}: {
  encodedCourse: string;
  encodedSubject: string;
}) => {
  return Yup.object().shape(
    {
      question_text: Yup.string().when("question_image_base64", {
        is: null,
        then: () => Yup.string().required("Please enter your question."),
        otherwise: () => Yup.string(),
      }),
      question_image_base64: Yup.mixed().when("question_text", {
        is: "",
        then: () =>
          Yup.mixed()
            .required("This field is required.")
            .nullable()
            .test("size", "File size is too big", (value: any) => {
              return !value || (value && value[0].size <= 512 * 1024);
            }),
        otherwise: () => Yup.mixed().nullable(),
      }),
      answer_text1: Yup.string().when("optionAImage", {
        is: null,
        then: () => Yup.string().required("This field is required."),
        otherwise: () => Yup.string().nullable(),
      }),
      optionAImage: Yup.mixed().when("answer_text1", {
        is: "",
        then: () =>
          Yup.mixed()
            .required("This field is required.")
            .nullable()
            .test("size", "File size is too big", (value: any) => {
              return !value || (value && value[0].size <= 512 * 1024);
            }),
        otherwise: () => Yup.mixed().nullable(),
      }),
      answer_text2: Yup.string().when("optionBImage", {
        is: null,
        then: () => Yup.string().required("This field is required."),
        otherwise: () => Yup.string().nullable(),
      }),
      optionBImage: Yup.mixed().when("answer_text2", {
        is: "",
        then: () =>
          Yup.mixed()
            .required("This field is required.")
            .nullable()
            .test("size", "File size is too big.", (value: any) => {
              return !value || (value && value[0].size <= 512 * 1024);
            }),
        otherwise: () => Yup.mixed().nullable(),
      }),
      answer_text3: Yup.string().when("optionCImage", {
        is: null,
        then: () => Yup.string().required("This field is required."),
        otherwise: () => Yup.string().nullable(),
      }),
      optionCImage: Yup.mixed().when("answer_text3", {
        is: "",
        then: () =>
          Yup.mixed()
            .required("This field is required.")
            .nullable()
            .test("size", "File size is too big", (value: any) => {
              return !value || (value && value[0].size <= 512 * 1024);
            }),
        otherwise: () => Yup.mixed().nullable(),
      }),
      answer_text4: Yup.string().when("optionDImage", {
        is: null,
        then: () => Yup.string().required("This field is required."),
        otherwise: () => Yup.string().nullable(),
      }),
      optionDImage: Yup.mixed().when("answer_text4", {
        is: "",
        then: () =>
          Yup.mixed()
            .required("This field is required.")
            .nullable()
            .test("size", "File size is too big.", (value: any) => {
              return !value || (value && value[0].size <= 512 * 1024);
            }),
        otherwise: () => Yup.mixed().nullable(),
      }),
      answer_text5: Yup.string().when("optionEImage", {
        is: (optionEImage: any) =>
          encodedCourse === "KUUMAT" && optionEImage === null,
        then: () => Yup.string().required("This field is required."),
        otherwise: () => Yup.string().nullable(),
      }),
      optionEImage: Yup.mixed().when("answer_text5", {
        is: (answer_text5: any) =>
          encodedCourse === "KUUMAT" && answer_text5 === "",
        then: () =>
          Yup.mixed()
            .required("This field is required.")
            .nullable()
            .test("size", "File size is too big.", (value: any) => {
              return !value || (value && value[0].size <= 512 * 1024);
            }),
        otherwise: () => Yup.mixed().nullable(),
      }),
      answer: Yup.string().required("This field is required."),
      description: Yup.string().when("image", {
        is: (image: any) =>
          encodedSubject !== "General%20Awareness" && image === null,
        then: () => Yup.string().required("This field is required."),
        otherwise: () => Yup.string().nullable(),
      }),
      image: Yup.mixed().when("description", {
        is: (description: string) =>
          encodedSubject !== "General%20Awareness" && description === "",
        then: () =>
          Yup.mixed()
            .required("This field is required.")
            .nullable()
            .test("size", "File size is too big.", (value: any) => {
              return !value || (value && value[0].size <= 512 * 1024);
            }),
        otherwise: () => Yup.mixed().nullable(),
      }),
    },
    [
      ["question_text", "question_image_base64"],
      ["description", "image"],
      ["answer_text5", "optionEImage"],
      ["answer_text4", "optionDImage"],
      ["answer_text3", "optionCImage"],
      ["answer_text2", "optionBImage"],
      ["answer_text1", "optionAImage"],
    ]
  );
};

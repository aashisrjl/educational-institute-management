import * as Yup from "yup";

export const questionSetSchema = Yup.object().shape({
  question_text: Yup.string().required("Question Title is required!"),
  question_answer_options: Yup.array().of(
    Yup.object().shape({
      answer_text: Yup.string().required("Option text is required"),
      answer_image: Yup.mixed().required("Option image is required"),
    })
  ),
});

// export const questionSetSchema = Yup.object().shape({
//   has_child: Yup.boolean().required(),
//   question_answer_options: Yup.array().when("has_child", {
//     is: true,
//     then: Yup.array().of(
//       Yup.object().shape({
//         answer_text: Yup.string().required("Option text is required"),
//         answer_image: Yup.mixed().required("Option image is required"),
//       })
//     ),
//   }),
//   question_text: Yup.string().required("Question Title is required!"),
// });

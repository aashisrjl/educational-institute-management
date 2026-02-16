import { IQuestion } from "@sikaai/service/sikaai-question";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64/index";

export const getQuesUploadReqBody = async ({
  questionDetails,
  questionSetId,
  encodedCourse,
  data,
  encodedSubject,
}: {
  questionDetails: any;
  questionSetId: string;
  encodedCourse: string;
  data?: any;
  encodedSubject: string;
}) => {
  let reqBody: IQuestion = {
    question_text: questionDetails?.question_text,
    question_image_base64:
      typeof questionDetails?.question_image_base64 === "string"
        ? questionDetails?.question_image_base64
        : await convertToBase64(questionDetails?.question_image_base64?.[0]),
    subject_question_set_id: +questionSetId ?? 0,
    options: [
      {
        id: data?.options?.[0]?.id,
        answer_text: questionDetails?.answer_text1 || null,
        answer_image_base64:
          typeof questionDetails?.optionAImage === "string"
            ? questionDetails?.optionAImage
            : await convertToBase64(questionDetails?.optionAImage?.[0]),
        is_correct: questionDetails?.answer === "A",
      },
      {
        id: data?.options?.[1]?.id,
        answer_text: questionDetails?.answer_text2 || null,
        answer_image_base64:
          typeof questionDetails?.optionBImage === "string"
            ? questionDetails?.optionBImage
            : await convertToBase64(questionDetails?.optionBImage?.[0]),
        is_correct: questionDetails?.answer === "B",
      },
      {
        id: data?.options?.[2]?.id,
        answer_text: questionDetails?.answer_text3 || null,
        answer_image_base64:
          typeof questionDetails?.optionCImage === "string"
            ? questionDetails?.optionCImage
            : await convertToBase64(questionDetails?.optionCImage?.[0]),
        is_correct: questionDetails?.answer === "C",
      },
      {
        id: data?.options?.[3]?.id,
        answer_text: questionDetails?.answer_text4 || null,
        answer_image_base64:
          typeof questionDetails?.optionDImage === "string"
            ? questionDetails?.optionDImage
            : await convertToBase64(questionDetails?.optionDImage?.[0]),
        is_correct: questionDetails?.answer === "D",
      },
      ...(encodedCourse === "KUUMAT"
        ? [
            {
              id: data?.options?.[4]?.id,
              answer_text: questionDetails?.answer_text5 || null,
              answer_image_base64:
                typeof questionDetails?.optionEImage === "string"
                  ? questionDetails?.optionEImage
                  : await convertToBase64(questionDetails?.optionEImage?.[0]),
              is_correct: questionDetails?.answer === "E",
            },
          ]
        : []),
    ],
  };
  if (encodedSubject !== "General%20Awareness") {
    reqBody = {
      ...reqBody,
      solution: {
        description: questionDetails?.description,
        solution_image_base64:
          typeof questionDetails?.image === "string"
            ? questionDetails?.image
            : await convertToBase64(questionDetails?.image?.[0]),
      },
    };
  }
  return reqBody;
};

export const getQuesUploadFormDefaultVal = ({
  encodedSubject,
  encodedCourse,
}: {
  encodedCourse: string;
  encodedSubject: string;
}) => {
  return {
    question_text: "",
    question_image_base64: null as FileList | null,
    answer_text1: null as string | null,
    answer_text2: null as string | null,
    answer_text3: null as string | null,
    answer_text4: null as string | null,
    answer_text5: encodedCourse === "KUUMAT" ? "" : null,
    optionAImage: null as FileList | null,
    optionBImage: null as FileList | null,
    optionCImage: null as FileList | null,
    optionDImage: null as FileList | null,
    optionEImage: encodedCourse === "KUUMAT" ? null : (null as FileList | null),
    answer: "",
    description: encodedSubject !== "General%20Awareness" ? "" : null,
    image:
      encodedSubject !== "General%20Awareness"
        ? (null as FileList | null)
        : null,
  };
};

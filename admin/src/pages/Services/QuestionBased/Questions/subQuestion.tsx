import { Box, Button, Flex } from "@chakra-ui/react";

import FormControl from "@sikaai/components/form/FormControl";
import { IQuestion, useCreateQuestion } from "@sikaai/service/sikaai-question";
import httpStatus from "http-status";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
  useForm,
} from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import CKForm, {
  IdefaultForm,
} from "@sikaai/pages/Services/QuestionBased/QuestionCKform";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { getQestionUploadFormSchema } from "@sikaai/schema/QuestionUploadForm";
import { getQuesUploadReqBody } from "@sikaai/request_body/QuestionUploadForm";
import { getQuesUploadFormDefaultVal } from "@sikaai/utils/GetDefalultValues/QuestionUploadForm";

interface IQuestionDetails {
  parent_content?: string;
  question_text: string;
  question_image_base64: FileList | null;
  answer_text1: string | null;
  answer_text2: string | null;
  answer_text3: string | null;
  answer_text4: string | null;
  answer_text5?: string | null;
  optionAImage: FileList | null;
  optionBImage: FileList | null;
  optionCImage: FileList | null;
  optionDImage: FileList | null;
  optionEImage?: FileList | null;
  answer: string;
  description: string | null;
  image: FileList | null;
}

const MyComponent = () => {
  // Breadcrumb navigation data
  const {
    service = "",
    serviceId = "",
    course = "",
    courseId = "",
    subject = "",
    subjectId = "",
    questionSet = "",
    questionSetId = "",
  } = useParams();

  const encodedService = encodeURIComponent(service);
  const encodedCourse = encodeURIComponent(course);
  const encodedSubject = encodeURIComponent(subject);
  const encodedQuestionSet = encodeURIComponent(questionSet);

  // TODO: useCallback
  const subDefaultValues = getQuesUploadFormDefaultVal({
    encodedCourse,
    encodedSubject,
  });

  const subQuestionSchema = getQestionUploadFormSchema({
    encodedCourse,
    encodedSubject,
  });

  // Breadcrumb navigation data
  const defaultValues = {
    parent_content: "",
    ...subDefaultValues,
  };
  const { mutateAsync: createQuestion, isLoading } = useCreateQuestion();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(subQuestionSchema),
  });

  const navigate = useNavigate();

  // Access optional params
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const parentId = queryParams.get("parentId");
  // Access optional params end

  const onSubmitHandler = async (questionDetails: IQuestionDetails) => {
    let requestBody: IQuestion = await getQuesUploadReqBody({
      questionDetails,
      questionSetId,
      encodedCourse,
      encodedSubject,
    });

    if (questionDetails.parent_content) {
      requestBody = {
        ...requestBody,
        parent_content: questionDetails.parent_content,
      };
    }

    const response = await createQuestion(
      parentId ? { ...requestBody, parent_id: +parentId } : requestBody
    );

    if (response.status === httpStatus.CREATED) {
      navigate(
        `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${encodedQuestionSet}/${questionSetId}`
      );
    }
  };

  return (
    <>
      {/* TODO: check this */}
      <form>
        <Flex direction={"column"} gap={5}>
          {!parentId && (
            <FormControl
              control="textArea"
              register={register}
              label="Description"
              name={`parent_content`}
              placeholder="  Description"
              error={errors?.parent_content?.message || ""}
            />
          )}
          <>
            <CKForm
              subject={encodedSubject}
              watch={watch as UseFormWatch<Partial<IdefaultForm>>}
              errors={errors}
              setValue={setValue as UseFormSetValue<Partial<IdefaultForm>>}
              register={register as UseFormRegister<Partial<IdefaultForm>>}
              course={encodedCourse}
            />
            <Button
              onClick={handleSubmit(onSubmitHandler)}
              type="submit"
              isLoading={isLoading}
            >
              Save
            </Button>
          </>
        </Flex>
      </form>
    </>
  );
};

function SubQuestion() {
  return (
    <Box borderRadius={"8px"}>
      <MyComponent />
    </Box>
  );
}

export default SubQuestion;

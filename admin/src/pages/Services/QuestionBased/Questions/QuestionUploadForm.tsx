import {
  Box,
  Button,
  Flex,
  Text,
  useDisclosure,
  Spacer,
} from "@chakra-ui/react";
import { toastSuccess } from "@sikaai/service/service-toast";
import { useCreateQuestion } from "@sikaai/service/sikaai-question";
import httpStatus from "http-status";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
  useForm,
} from "react-hook-form";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { sikaai_colors } from "@sikaai/theme/color";
import Switch from "@sikaai/components/switch";
import { yupResolver } from "@hookform/resolvers/yup";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import CKForm, { IdefaultForm } from "../QuestionCKform";
import { getQestionUploadFormSchema } from "@sikaai/schema/QuestionUploadForm";
import { getQuesUploadReqBody } from "@sikaai/request_body/QuestionUploadForm";
import { getQuesUploadFormDefaultVal } from "@sikaai/utils/GetDefalultValues/QuestionUploadForm";
import SubQuestion from "./subQuestion";

const QuestionUploadForm = () => {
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
  const defaultValues = getQuesUploadFormDefaultVal({
    encodedCourse,
    encodedSubject,
  });

  const questionSchema: any = getQestionUploadFormSchema({
    encodedCourse,
    encodedSubject,
  });

  // Breadcrumb navigation data
  const navigate = useNavigate();

  // Access optional params
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const parentId = queryParams.get("parentId");
  // end

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(questionSchema),
  });

  const {
    isOpen: isStatusOpen,
    onOpen: onStatusOpen,
    onClose: onStatusClose,
  } = useDisclosure();
  const { mutateAsync: createQuestion, isLoading } = useCreateQuestion();

  const toggleSwitch = () => {
    if (isStatusOpen) {
      onStatusClose();
    } else {
      onStatusOpen();
    }
  };

  const onSubmitHandler = async (questionDetails: typeof defaultValues) => {
    const requestBody = await getQuesUploadReqBody({
      questionDetails,
      questionSetId,
      encodedCourse,
      encodedSubject,
    });
    const response = await createQuestion(requestBody);
    if (response.status === httpStatus.CREATED) {
      reset(defaultValues);
      toastSuccess("Question set created successful");
      navigate(
        `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${encodedQuestionSet}/${questionSetId}`
      );
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmitHandler)}>
        <Box borderRadius={"8px"} p={3} bg={sikaai_colors.white}>
          <Flex
            direction={"column"}
            borderRadius={"8px"}
            p={3}
            gap={5}
            bg={sikaai_colors.white}
          >
            {!parentId && (
              <Box>
                <Flex gap={5}>
                  <Text
                    fontWeight={600}
                    fontSize={"16px"}
                    color={sikaai_colors.primary}
                  >
                    Description
                  </Text>
                  <Switch value={isStatusOpen} toggleSwitch={toggleSwitch} />
                </Flex>

                <Box>{isStatusOpen && <SubQuestion />}</Box>
              </Box>
            )}

            {!isStatusOpen &&
              (parentId ? (
                <SubQuestion />
              ) : (
                <>
                  <CKForm
                    subject={encodedSubject}
                    course={encodedCourse}
                    watch={watch as UseFormWatch<Partial<IdefaultForm>>}
                    errors={errors}
                    setValue={
                      setValue as UseFormSetValue<Partial<IdefaultForm>>
                    }
                    register={
                      register as UseFormRegister<Partial<IdefaultForm>>
                    }
                  />

                  {/* button */}
                  <Box>
                    <Flex pt={3}>
                      <Spacer />
                      <Flex gap={4}>
                        <Button type="submit" isLoading={isLoading}>
                          Save
                        </Button>
                        <Button
                          variant={"reset"}
                          onClick={() => {
                            navigate(
                              `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${encodedQuestionSet}/${questionSetId}`
                            );
                          }}
                        >
                          Cancel
                        </Button>
                      </Flex>
                    </Flex>
                  </Box>
                  {/* end */}
                </>
              ))}
          </Flex>
        </Box>
      </form>
    </>
  );
};
export default QuestionUploadForm;

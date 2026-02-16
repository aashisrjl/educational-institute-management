import {
  Flex,
  FormLabel,
  SimpleGrid,
  HStack,
  Button,
  Box,
  Text,
  Tooltip,
  Spacer,
  useDisclosure,
} from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import { AddImageIcon, BackIcon, TrashIcon } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import FormControl from "@sikaai/components/form/FormControl";
import ImageWithCancelButton from "@sikaai/components/ImageIcon/RemoveImageIcon";
import Options from "@sikaai/components/options";
import Spinner from "@sikaai/components/spinner";
import { getQuesUploadReqBody } from "@sikaai/request_body/QuestionUploadForm";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { getQuestionViewFormSchema } from "@sikaai/schema/QuestionViewForm";
import { toastSuccess } from "@sikaai/service/service-toast";
import {
  IOption,
  useDeleteQuestion,
  useGetQuestionSetById,
  useUpdateQuestionSetDetails,
} from "@sikaai/service/sikaai-question";
import { sikaai_colors } from "@sikaai/theme/color";
import httpStatus from "http-status";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

const QuestionViewForm = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const navigate = useNavigate();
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

  const answerOptions = [
    {
      label: "A",
      value: "A",
    },
    {
      label: "B",
      value: "B",
    },
    {
      label: "C",
      value: "C",
    },
    {
      label: "D",
      value: "D",
    },
    ...(encodedCourse === "KUUMAT"
      ? [
          {
            label: "E",
            value: "E",
          },
        ]
      : []),
  ];

  const defaultValues = {
    parent_id: null as null | number,
    parent_content: null as null | string,
    question_text: "",
    question_image_base64: null as FileList | null,
    answer_text1: "" as null | string,
    answer_text2: "" as null | string,
    answer_text3: "" as null | string,
    answer_text4: "" as null | string,
    answer_text5: encodedCourse === "KUUMAT" ? "" : null,
    optionAImage: null as FileList | null,
    optionBImage: null as FileList | null,
    optionCImage: null as FileList | null,
    optionDImage: null as FileList | null,
    optionEImage: encodedCourse === "KUUMAT" ? null : (null as FileList | null),
    answer: "",
    description: "" as null | string,
    image: null as null | FileList,
  };

  const schema = getQuestionViewFormSchema({
    encodedCourse,
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(schema),
  });

  // Breadcrumb navigation data
  const { id = "" } = useParams();

  // react queries
  const { data, isFetching } = useGetQuestionSetById({
    id: questionSetId,
  });
  const { mutateAsync: updateQuestion, isLoading } =
    useUpdateQuestionSetDetails();

  const { mutateAsync: deleteQuestion } = useDeleteQuestion();
  // react queries end

  // TODO: simplify this logic
  function getAnswer(answerArray: IOption[]) {
    if (answerArray?.[0]?.is_correct) {
      return "A";
    } else if (answerArray?.[1]?.is_correct) {
      return "B";
    } else if (answerArray?.[2]?.is_correct) {
      return "C";
    } else if (answerArray?.[3]?.is_correct) {
      return "D";
    } else if (answerArray?.[4]?.is_correct) {
      return "E";
    } else {
      return "";
    }
  }

  const onSubmitHandler = async (questionDetails: typeof defaultValues) => {
    const requestBody = {
      ...(await getQuesUploadReqBody({
        questionDetails,
        questionSetId,
        encodedCourse,
        data: questionDetailsProp,
        encodedSubject,
      })),
      id: +id,
      parent_id: questionDetails?.parent_id && +questionDetails?.parent_id,
      parent_content: questionDetails?.parent_content,
    };

    const response = await updateQuestion(requestBody);
    if (response.status === httpStatus.OK) {
      reset();
      navigate(-1);
      toastSuccess("Question set updated successful");
      navigate(
        `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${encodedQuestionSet}/${questionSetId}`
      );
    }
  };

  const questionDetailsProp =
    data?.question?.find(item => item.id === +id) || null;

  useEffect(() => {
    if (questionDetailsProp) {
      reset({
        ...defaultValues,
        parent_content: questionDetailsProp?.parent?.parent_content,
        parent_id: +questionDetailsProp?.parent?.id,
        question_text: questionDetailsProp?.question_text,
        question_image_base64: questionDetailsProp?.question_image,
        answer_text1: questionDetailsProp?.options?.[0]?.answer_text,
        answer_text2: questionDetailsProp?.options?.[1]?.answer_text,
        answer_text3: questionDetailsProp?.options?.[2]?.answer_text,
        answer_text4: questionDetailsProp?.options?.[3]?.answer_text,
        answer_text5: questionDetailsProp?.options?.[4]?.answer_text,
        // TODO:
        // this doesnot seem to be required
        // except to show the icon green
        optionAImage: questionDetailsProp?.options?.[0]?.answer_image,
        optionBImage: questionDetailsProp?.options?.[1]?.answer_image,
        optionCImage: questionDetailsProp?.options?.[2]?.answer_image,
        optionDImage: questionDetailsProp?.options?.[3]?.answer_image,
        optionEImage: questionDetailsProp?.options?.[4]?.answer_image,
        answer: getAnswer(questionDetailsProp?.options),
        description: questionDetailsProp?.solution?.description ?? "",
        image: questionDetailsProp?.solution?.image ?? "",
      });
    }
  }, [questionDetailsProp]);

  if (isFetching) {
    return <Spinner />;
  }

  const handleDelete = () => {
    deleteQuestion({ id });
    navigate(
      `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${encodedQuestionSet}/${questionSetId}`
    );
  };

  return (
    // TODO: add description portion
    <Box bgColor={sikaai_colors.white} p={5} borderRadius={"8px"}>
      <form onSubmit={handleSubmit(onSubmitHandler)}>
        <Flex
          sx={{
            "&:hover": {
              cursor: "pointer",
            },
          }}
          onClick={() => {
            onOpen();
            /* deleteQuestion({ id });
            navigate(
              `${NAVIGATION_ROUTES.VIEW_QUESTION_SET}/${encodedService}/${serviceId}/${encodedCourse}/${courseId}/${encodedSubject}/${subjectId}/${encodedQuestionSet}/${questionSetId}`
            );*/
          }}
        >
          <Button
            onClick={() => navigate(-1)}
            variant={"ghost"}
            fontWeight={"bold"}
            fontSize={"xl"}
            color={sikaai_colors.primary}
          >
            <BackIcon /> Back
          </Button>
          <Spacer />
          <TrashIcon />
        </Flex>
        <Flex direction={"column"} gap={4}>
          <Box>
            {questionDetailsProp?.parent?.parent_content && (
              <FormControl
                control="textArea"
                register={register}
                label="Description"
                name={`parent_content`}
                placeholder="  Description"
                error={errors?.parent_content?.message || ""}
              />
            )}
          </Box>
          <Options
            text={"Question"}
            name={"question_text"}
            placeholder={"Enter your question"}
            value={watch("question_text")}
            setValue={setValue}
            errorMessage={
              errors?.question_text?.message ||
              errors?.question_image_base64?.message ||
              ""
            }
            register={register}
            // options
            optionImageId={"questionImage"}
            optionValue={watch("question_image_base64")}
            optionName={"question_image_base64"}
            imgSrc={questionDetailsProp?.question_image}
            isSecondComponent={true}
          />

          <Box>
            <Text
              fontWeight={600}
              fontSize={"16px"}
              color={sikaai_colors.primary}
              mb={2}
            >
              Options :
            </Text>
            <SimpleGrid
              columns={{ base: 2, sm: 1, md: 2, lg: 2, xl: 2 }}
              spacing={5}
            >
              <Options
                text={"A"}
                value={watch("answer_text1")}
                setValue={setValue}
                errorMessage={
                  errors?.answer_text1?.message ||
                  errors?.optionAImage?.message ||
                  ""
                }
                name={"answer_text1"}
                placeholder={"option A"}
                register={register}
                // options
                optionImageId={"optionImageA"}
                optionValue={watch("optionAImage")}
                optionName={"optionAImage"}
                imgSrc={questionDetailsProp?.options?.[0]?.answer_image}
              />

              <Options
                text={"B"}
                value={watch("answer_text2")}
                setValue={setValue}
                errorMessage={
                  errors?.answer_text2?.message ||
                  errors?.optionBImage?.message ||
                  ""
                }
                name={"answer_text2"}
                placeholder={"option B"}
                register={register}
                // options
                optionImageId={"optionBImage"}
                optionValue={watch("optionBImage")}
                optionName={"optionBImage"}
                imgSrc={questionDetailsProp?.options?.[1]?.answer_image}
              />

              <Options
                text={"C"}
                name={"answer_text3"}
                placeholder={"option C"}
                value={watch("answer_text3")}
                setValue={setValue}
                errorMessage={
                  errors?.answer_text3?.message ||
                  errors?.optionCImage?.message ||
                  ""
                }
                register={register}
                // options
                optionImageId={"optionCImage"}
                optionValue={watch("optionCImage")}
                optionName={"optionCImage"}
                imgSrc={questionDetailsProp?.options?.[2]?.answer_image}
              />

              <Options
                text={"D"}
                name={"answer_text4"}
                placeholder={"option D"}
                value={watch("answer_text4")}
                setValue={setValue}
                errorMessage={
                  errors?.answer_text4?.message ||
                  errors?.optionDImage?.message ||
                  ""
                }
                register={register}
                // options
                optionImageId={"optionDImage"}
                optionValue={watch("optionDImage")}
                optionName={"optionDImage"}
                imgSrc={questionDetailsProp?.options?.[3]?.answer_image}
              />

              {encodedCourse === "KUUMAT" && (
                <Options
                  text={"E"}
                  name={"answer_text5"}
                  placeholder={"option E"}
                  value={watch("answer_text5")}
                  setValue={setValue}
                  errorMessage={
                    errors?.answer_text5?.message ||
                    errors?.optionEImage?.message ||
                    ""
                  }
                  register={register}
                  // options
                  optionImageId={"optionEImage"}
                  optionValue={watch("optionEImage")}
                  optionName={"optionEImage"}
                  imgSrc={questionDetailsProp?.options?.[4]?.answer_image}
                />
              )}
            </SimpleGrid>
          </Box>
          <Box>
            <Flex gap={6}>
              <Text
                fontWeight={600}
                fontSize={"16px"}
                color={sikaai_colors.primary}
                whiteSpace={"nowrap"}
              >
                Choose the correct Answer :
              </Text>
              <FormControl
                control="radio"
                value={
                  questionDetailsProp?.options
                    ? getAnswer(questionDetailsProp?.options)
                    : "A"
                }
                options={answerOptions}
                register={register}
                name={`answer`}
                error={errors?.answer?.message || ""}
              />
            </Flex>
          </Box>
          {encodedSubject !== "General%20Awareness" && (
            <Box>
              <Text
                fontWeight={600}
                fontSize={"16px"}
                color={sikaai_colors.primary}
                mb={2}
              >
                Solution :
              </Text>
              <HStack justifyContent={"space-around"} gap={3} wrap={"nowrap"}>
                <FormControl
                  control="editor"
                  name={`description`}
                  placeholder="Description"
                  data={watch("description")}
                  onChange={(data: string) => setValue("description", data)}
                  error={
                    errors?.description?.message || errors?.image?.message || ""
                  }
                />

                <Box width={"6.5%"}>
                  <Tooltip
                    label="Select Image"
                    placement={"top"}
                    bg="white"
                    border="none"
                    boxShadow={"base"}
                  >
                    <FormLabel
                      htmlFor="image"
                      style={{ alignSelf: "center" }}
                      sx={{
                        "& svg": {
                          "& > circle": {
                            fill: watch("image") ? "green" : "#E37125",
                          },
                        },
                      }}
                    >
                      <AddImageIcon />
                    </FormLabel>
                  </Tooltip>
                  <FormControl
                    id="image"
                    control="file"
                    register={register}
                    name={"image"}
                    display="none"
                  />
                </Box>
              </HStack>
              {
                <ImageWithCancelButton
                  image={watch("image")}
                  imageSrc={questionDetailsProp?.solution?.image}
                  onImageRemove={() => setValue("image", null)}
                />
              }
            </Box>
          )}
          <Button type="submit" isLoading={isLoading}>
            Update
          </Button>
        </Flex>
      </form>
      <ModalForm
        title={"Delete"}
        isModalOpen={isOpen}
        closeModal={onClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Delete"}
        submitHandler={handleDelete}
        modalSize={"sm"}
      >
        <Text>Are you sure you want to delete?</Text>
      </ModalForm>
    </Box>
  );
};

export default QuestionViewForm;

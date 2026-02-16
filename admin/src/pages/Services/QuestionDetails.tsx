import {
  Box,
  Button,
  Flex,
  Radio,
  RadioGroup,
  SimpleGrid,
  Stack,
  Switch,
  Text,
  VStack,
} from "@chakra-ui/react";
import { TrashIcon } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  IAddQuestion,
  useAddQuestions,
  useGetQuestionDetail,
  useUpdateQuestions,
} from "@sikaai/service/sikaai-question";
import { sikaai_colors } from "@sikaai/theme/color";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { AddIcon } from "@chakra-ui/icons";
import MultiImageSelect from "./MultiImageUpload";
import MultiImageUpdate from "./MultiImageUpdate";
import PreviewMathText, {
  convertMathMLToLatex,
  convertToCustomMathML,
} from "@sikaai/components/PreviewMathText";
import { useInitData } from "@sikaai/context/index";
import { isPermissionAvailable } from "@sikaai/utils/constant";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { questionSetSchema } from "./questionSetSchema";

interface LocationState {
  setDetails: { id: string; name: string };
  sectionDetails: { id: string; name: string };
  questionId?: string;
  testName: string;
  uniName: string;
  parentId?: string;
  updateId?: string;
}

const answerDefaultValue = [
  {
    answer_option_images: [],
    answer_text: "",
    answer_text_latex: "",
    is_correct: true,
  },
  {
    answer_option_images: [],
    answer_text: "",
    answer_text_latex: "",
    is_correct: false,
  },
  {
    answer_option_images: [],
    answer_text: "",
    answer_text_latex: "",
    is_correct: false,
  },
  {
    answer_option_images: [],
    answer_text: "",
    answer_text_latex: "",
    is_correct: false,
  },
];

const QuestionDetails = () => {
  const {
    uniName,
    testName,
    sectionDetails: { id: sectionId },
    setDetails: { name: setName, id: setId },
    parentId,
    updateId,
  } = useLocation().state as LocationState;
  const navigate = useNavigate();
  const [optionValues, setOptionValues] = useState("0");
  const [answerOptionIndex, setAnswerOptionIndex] = useState<boolean[]>([]);

  const initData = useInitData();

  const isDisabled = isPermissionAvailable({
    data: initData?.data?.permissions["admission_test"],
    permission: "update",
  })
    ? false
    : true;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    getValues,
    control,
    reset,
    formState: { errors },
  } = useForm<IAddQuestion>({
    defaultValues: {
      question_answer_options: answerDefaultValue,
      question_images: [],
      has_child: false,
      marks: "1",
      question_solution: { description: "", uploaded_solution_images: [] },
    },
    // resolver: yupResolver(questionSetSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "question_answer_options",
  });

  //Query
  const { mutateAsync: addMutation, isLoading: addLoading } = useAddQuestions();
  const { data: questionDetails, isLoading: detailLoading } =
    useGetQuestionDetail(updateId);
  const { mutateAsync: updateMutation, isLoading: updateLoading } =
    useUpdateQuestions();

  const onSubmitHandler = async (questionDetail: IAddQuestion) => {
    const answerOption = getValues("question_answer_options").map(
      (item, index) => {
        const mathml = convertToCustomMathML(item.answer_text);
        return {
          ...item,
          answer_text_latex: convertMathMLToLatex(mathml),
          answer_text: mathml,
          is_correct:
            answerOptionIndex[index] ??
            questionDetail.question_answer_options[index].is_correct,
        };
      }
    );

    try {
      if (updateId) {
        const updateQuestionImage = getValues("question_images")?.filter(
          e => typeof e === "string"
        );
        const updatedAnswerImage = answerOption.map(e => {
          return {
            ...e,
            answer_option_images: e.answer_option_images?.filter(
              i => typeof i === "string"
            ),
          };
        });
        const updatedSolutionImages = getValues(
          "question_solution.uploaded_solution_images"
        )?.filter(e => typeof e === "string");
        const { parent: _, ...rest } = questionDetail;
        await updateMutation({
          ...rest,
          updateId,
          section: undefined,
          question_answer_options: updatedAnswerImage,
          question_images: updateQuestionImage,
          question_solution: {
            description: questionDetail.question_solution?.description ?? "",
            uploaded_solution_images: updatedSolutionImages,
            solution_latex: convertMathMLToLatex(
              convertToCustomMathML(
                questionDetail.question_solution?.description ?? ""
              )
            ),
          },
        });
      } else {
        const mathmlQuestion = convertToCustomMathML(
          questionDetail.question_text
        );
        await addMutation({
          ...questionDetail,
          question_text: mathmlQuestion,
          question_text_latex: convertMathMLToLatex(mathmlQuestion),
          section: +sectionId,
          question_answer_options: answerOption,
          question_set_id: +setId,
          parent: parentId ?? null,
          question_solution: {
            ...questionDetail.question_solution,
            description: questionDetail.question_solution?.description ?? "",
            solution_latex: convertMathMLToLatex(
              convertToCustomMathML(
                questionDetail.question_solution?.description ?? ""
              )
            ),
          },
        });
      }
      navigate(-1);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (questionDetails) {
      reset({ ...questionDetails });
      setOptionValues(
        (questionDetails as IAddQuestion)?.question_answer_options
          ?.findIndex(option => option.is_correct)
          .toString()
      );
    }
  }, [questionDetails]);

  if (detailLoading) return <>loading</>;

  return (
    <div>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[
          {
            name: uniName,
            route: "/tests",
          },
          {
            name: testName,
            route: "/tests",
          },
          {
            name: setName,
            route: "",
            notClickable: true,
          },
          {
            name: "Question Setup",
            route: "",
            notClickable: true,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <form onSubmit={handleSubmit(onSubmitHandler)}>
          {!parentId && (
            <Controller
              control={control}
              name="has_child"
              render={({ field: { onChange, onBlur, value } }) => (
                <Flex gap={3} alignItems={"center"}>
                  <Text
                    fontSize={"lg"}
                    fontWeight={"semibold"}
                    color={sikaai_colors.primary_500}
                  >
                    Is Paragraph Question?
                  </Text>
                  <Switch
                    colorScheme={"orange"}
                    onChange={e => onChange(e.target.checked)}
                    onBlur={onBlur}
                    isChecked={value}
                  />
                </Flex>
              )}
            ></Controller>
          )}
          <Box
            border={`1px solid ${sikaai_colors.gray_border}`}
            my={3}
            p={4}
            borderRadius={"8px"}
            bgColor={sikaai_colors.white}
          >
            <Flex gap={4} mb={2}>
              <FormControl
                control="textArea"
                size="sm"
                register={register}
                name="question_text"
                label="Question Heading"
                error={errors?.question_text?.message || ""}
                isDisabled={isDisabled}
                isRequired
              />
            </Flex>
            {/<(mml|math)/.test(watch("question_text")) && (
              <PreviewMathText text={watch("question_text")} />
            )}
            {updateId && questionDetails?.question_images ? (
              <MultiImageUpdate
                isDisabled={isDisabled}
                formName="question_images"
                setValue={setValue}
                key={"question_images_update"}
                initialImages={questionDetails?.question_images as any}
                type="question_image"
              />
            ) : (
              <MultiImageSelect
                formName="question_images"
                setValue={setValue}
                key={"question_images"}
              />
            )}

            {!watch("has_child") && (
              <>
                <VStack my={5} alignItems={"flex-start"}>
                  <Text
                    fontWeight={"semibold"}
                    fontSize={"lg"}
                    color={sikaai_colors.primary_500}
                    width={"250px"}
                  >
                    Choose Question Score
                  </Text>
                  <FormControl
                    control="input"
                    size="sm"
                    register={register}
                    name="marks"
                    width="560px"
                    height="50px"
                    borderRadius="10px"
                    isDisabled={isDisabled}
                    // label="Question Heading"
                    // color={sikaai_colors.primary_500}
                    error={errors?.marks?.message || ""}
                    isRequired
                    type="number"
                    min={0}
                    onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
                      e.target instanceof HTMLElement && e.target.blur()
                    }
                  />
                </VStack>
                <Text
                  my={4}
                  fontWeight={"semibold"}
                  fontSize={"lg"}
                  color={sikaai_colors.primary_500}
                >
                  Choose Option
                </Text>
                <Box>
                  <SimpleGrid columns={2} spacing={10} mb={4} gap={6}>
                    {fields.map((item, index) => (
                      <Box key={item.id}>
                        <Flex gap={4}>
                          <FormControl
                            control="textArea"
                            size="sm"
                            register={register}
                            label={`Option ${index + 1}`}
                            isDisabled={isDisabled}
                            FormLabelComp={
                              fields.length > 2 && (
                                <Box
                                  cursor={"pointer"}
                                  onClick={() => remove(index)}
                                >
                                  <TrashIcon />
                                </Box>
                              )
                            }
                            name={`question_answer_options.${index}.answer_text`}
                            placeholder={`Option ${index + 1}`}
                            error={
                              errors?.question_answer_options?.[index]
                                ?.answer_text?.message || ""
                            }
                          />
                        </Flex>
                        {/<(mml|math)/.test(
                          watch(`question_answer_options.${index}.answer_text`)
                        ) && (
                          <PreviewMathText
                            text={watch(
                              `question_answer_options.${index}.answer_text`
                            )}
                          />
                        )}
                        {updateId &&
                        questionDetails?.question_answer_options[index]
                          ?.answer_option_images ? (
                          <MultiImageUpdate
                            formName={`question_answer_options.${index}.answer_option_images`}
                            setValue={setValue}
                            key={`question_answer_options.${index}.answer_option_images_update`}
                            initialImages={
                              questionDetails?.question_answer_options[index]
                                ?.answer_option_images as any
                            }
                            type="answer_option_image"
                            isDisabled={isDisabled}
                          />
                        ) : (
                          <MultiImageSelect
                            formName={`question_answer_options.${index}.answer_option_images`}
                            setValue={setValue}
                            key={`question_answer_options.${index}.answer_option_images`}
                          />
                        )}
                      </Box>
                    ))}
                    {fields.length <= 3 && (
                      <Box
                        width={"100%"}
                        backgroundColor={"rgba(247, 250, 252, 1)"}
                        display={"flex"}
                        justifyContent={"center"}
                        alignItems={"center"}
                        minHeight={"67px"}
                      >
                        <Flex gap={3} alignItems={"center"}>
                          <Button
                            variant={"round"}
                            color={sikaai_colors.secondary_500}
                            backgroundColor={"rgb(30, 133, 199, 0.4)"}
                            onClick={() => append({ ...answerDefaultValue[1] })}
                          >
                            <AddIcon color={sikaai_colors.secondary_500} />
                          </Button>
                          <Text color={"blue.400"}>Add Options</Text>
                        </Flex>
                      </Box>
                    )}
                  </SimpleGrid>
                </Box>
              </>
            )}
          </Box>

          {!watch("has_child") && (
            <>
              <Box
                border={`1px solid ${sikaai_colors.gray_border}`}
                my={3}
                p={4}
                borderRadius={"8px"}
                bgColor={sikaai_colors.white}
                display={"flex"}
                width={["100%", null, null, null, "60%"]}
                gap={10}
                // justifyContent={"space-between"}
              >
                <Text
                  color={sikaai_colors.primary_500}
                  fontWeight={"bold"}
                  fontSize={"lg"}
                >
                  Choose Correct Option
                </Text>

                <RadioGroup
                  isDisabled={isDisabled}
                  onChange={(event: any) => {
                    setOptionValues(event);
                    const falseOpt = Array.from({ length: 4 }, () => false);
                    falseOpt[event] = true;
                    setAnswerOptionIndex(falseOpt);
                  }}
                  value={optionValues}
                >
                  <Stack direction="row" flexWrap={"wrap"} gap={8}>
                    {fields.map((item, index) => (
                      <Radio key={item.id} value={`${index}`}>
                        Option {index + 1}
                      </Radio>
                    ))}
                  </Stack>
                </RadioGroup>
              </Box>
              <Box
                border={`1px solid ${sikaai_colors.gray_border}`}
                my={3}
                p={4}
                borderRadius={"8px"}
                bgColor={sikaai_colors.white}
              >
                <Text
                  color={sikaai_colors.primary_500}
                  width={"30%"}
                  fontWeight={"bold"}
                  fontSize={"lg"}
                  mb={2}
                >
                  Solution
                </Text>

                <Flex gap={4} mb={2}>
                  <FormControl
                    isDisabled={isDisabled}
                    size="sm"
                    control="textArea"
                    name="question_solution.description"
                    // placeholder="Solution"
                    register={register}
                    // label="Question Solution"
                  />
                </Flex>
                {/<(mml|math)/.test(watch("question_solution.description")) && (
                  <PreviewMathText
                    text={watch("question_solution.description")}
                  />
                )}
                {updateId &&
                questionDetails?.question_solution?.solution_images ? (
                  <MultiImageUpdate
                    isDisabled={isDisabled}
                    formName={`question_solution.uploaded_solution_images`}
                    setValue={setValue}
                    key={`question_solution.uploaded_solution_images_update`}
                    initialImages={
                      questionDetails?.question_solution?.solution_images as any
                    }
                    type="solution_image"
                  />
                ) : (
                  <MultiImageSelect
                    formName={`question_solution.uploaded_solution_images`}
                    setValue={setValue}
                    key={`question_solution.uploaded_solution_images`}
                  />
                )}
              </Box>
            </>
          )}
          {!isDisabled && (
            <Button type="submit" isLoading={addLoading || updateLoading}>
              Save
            </Button>
          )}
        </form>
      </Box>
    </div>
  );
};

export default QuestionDetails;

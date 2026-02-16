import { Box, Flex, Switch, Text } from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import FormControl from "@sikaai/components/form/FormControl";
import {
  IAddExam,
  useEditExam,
  useGetAllExamCenter,
  useGetSingleExam,
  usePostExam,
} from "@sikaai/service/service-exam";
import { useGetQuestionSetPerTest } from "@sikaai/service/sikaai-modelSet";
import { useGetAllAdmissionTest } from "@sikaai/service/sikaai-services";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { format, parseISO } from "date-fns";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import * as Yup from "yup";

const schemaValidation = Yup.object().shape({
  date: Yup.date()
    .required("Start Date is required")
    .typeError("Start date must be a valid date"),
  start_time: Yup.string().required("Start time is required"),
  end_time: Yup.string().required("End time is required "),
  is_real_time_result: Yup.boolean(),
  batch_no: Yup.string()
    .required("Batch number is required")
    .max(10, "Batch number cannot be more than 10"),
  scheduled_result_time: Yup.string().when(
    "is_real_time_result",
    (is_real_time_result, schema) => {
      return is_real_time_result[0]
        ? schema.notRequired()
        : Yup.string().required("Scheduled result time is required");
    }
  ),
});

const initialValue = {
  name: "",
};

const ExamInfoModal = ({
  updateId,
  isModalOpen,
  onModalClose,
  setUpdateId,
}: {
  updateId?: string;
  isModalOpen: boolean;
  onModalClose: () => void;
  setUpdateId: Dispatch<SetStateAction<string>>;
}) => {
  const {
    control,
    handleSubmit,
    register,
    watch,
    reset,
    formState: { errors },
  } = useForm<IAddExam>({
    defaultValues: initialValue,
    mode: "onSubmit",
    resolver: yupResolver(schemaValidation),
  });

  const [editorVal, setEditorVal] = useState("");
  //React Query
  const addExam = usePostExam();
  const { data: singleExam } = useGetSingleExam(updateId ?? "");
  const { mutateAsync: updateExam, isLoading: updateLoading } = useEditExam();
  const { data: allAdmissionTest } = useGetAllAdmissionTest();
  const { data: questionSetData } = useGetQuestionSetPerTest({
    id: watch("admission_test")?.toString() ?? "",
  });
  const { data: examCenter } = useGetAllExamCenter({
    enabled: watch("type") === "ph",
    search: "",
  });

  const admissionOptions = formatSelectOptions({
    data: allAdmissionTest,
    labelKeys: ["name"],
    valueKey: "id",
  });

  const questionSetOptions = formatSelectOptions({
    data: questionSetData,
    labelKeys: ["name"],
    valueKey: "id",
  });

  const examCenterOptions = formatSelectOptions({
    data: examCenter,
    labelKeys: ["name"],
    valueKey: "id",
  });

  const onAddExam = async (data: IAddExam) => {
    const examOBJ = { ...data, instructions: editorVal };
    if (data.is_real_time_result) delete examOBJ.scheduled_result_time;
    try {
      await addExam.mutateAsync({
        ...examOBJ,
        date: format(data.date, "yyyy-MM-dd"),
      });
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onEditExam = async (data: IAddExam) => {
    const examOBJ = { ...data };

    if (data.is_real_time_result) delete examOBJ.scheduled_result_time;
    try {
      await updateExam({
        data: {
          ...examOBJ,
          date: format(data.date, "yyyy-MM-dd"),
          instructions: editorVal,
        },
        id: updateId ?? "",
      });
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onCloseHandler = () => {
    onModalClose();
    setUpdateId("");
    reset({});
    setEditorVal("");
  };

  useEffect(() => {
    if (singleExam) {
      setEditorVal(singleExam.instructions ?? "");
      const parsedDate = parseISO(singleExam.scheduled_result_time ?? "");
      const formattedDate = format(parsedDate, "yyyy-MM-dd'T'HH:mm:ss");
      reset({
        ...singleExam,
        scheduled_result_time: formattedDate,
        admission_test: singleExam.admission_test_details.id,
        question_set_id: singleExam.exam_sets[0]?.question_set,
      });
    }
  }, [singleExam, allAdmissionTest]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={"Live Exam Setup"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Save"}
        submitHandler={handleSubmit(updateId ? onEditExam : onAddExam)}
        isLoading={addExam.isLoading || updateLoading}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Exam Name"}
            label={"Exam Name"}
            isRequired
            borderRadius="6px"
          />
          <FormControl
            control={"select"}
            options={admissionOptions}
            size={"md"}
            name={"admission_test"}
            label={"Admission Test"}
            placeholder={"Pick Admission Test"}
            register={register}
            selectControl={control}
          />
        </Flex>
        <Flex gap={3}>
          {questionSetOptions && questionSetData && (
            <FormControl
              control={"select"}
              options={questionSetOptions}
              size={"md"}
              name={"question_set_id"}
              label={"Question Set"}
              placeholder={"Pick Question Set"}
              register={register}
              selectControl={control}
              isRequired
            />
          )}
          <FormControl
            control={"select"}
            options={[
              {
                label: "Online",
                value: "on",
              },
              {
                label: "Physical",
                value: "ph",
              },
            ]}
            size={"md"}
            name={"type"}
            label={"Exam Type"}
            placeholder={"Pick Exam Type"}
            register={register}
            selectControl={control}
          />
        </Flex>
        <FormControl
          label="Exam Instruction"
          control="editor"
          name={"instructions"}
          placeholder={"Enter Exam Instruction"}
          data={editorVal ?? ""}
          onChange={(data: string) => setEditorVal(data)}
          // error={errorMessage}
        />
        <Flex gap={3}>
          <FormControl
            control={"input"}
            label={"Exam Date"}
            type={"date"}
            name={"date"}
            placeholder={""}
            register={register}
            variant={"outline"}
            style={{
              minHeight: "35px",
              borderRadius: "9px",
            }}
            isRequired
            width="100%"
            min={format(new Date(), "yyyy-MM-dd")}
          />
          <Box width={"100%"} display={"flex"} gap={3}>
            <FormControl
              control={"input"}
              label={"Exam Start Time"}
              type={"time"}
              name={"start_time"}
              step="1"
              placeholder={""}
              register={register}
              variant={"outline"}
              style={{
                minHeight: "35px",
                borderRadius: "9px",
              }}
              required
              error={errors?.start_time?.message || ""}
            />
            <FormControl
              control={"input"}
              label={"Exam End Time"}
              type={"time"}
              name={"end_time"}
              placeholder={""}
              register={register}
              step="1"
              variant={"outline"}
              style={{
                minHeight: "35px",
                borderRadius: "9px",
              }}
              required
              error={errors?.end_time?.message || ""}
            />
          </Box>
        </Flex>
        {watch("type") === "ph" && (
          <FormControl
            control={"select"}
            options={examCenterOptions}
            size={"md"}
            name={"exam_center"}
            label={"Exam Center"}
            placeholder={"Pick Exam Center"}
            register={register}
            selectControl={control}
          />
        )}
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"batch_no"}
          placeholder={"Enter Batch Number"}
          label={"Batch Number"}
          required
          borderRadius="6px"
          error={errors.batch_no?.message || ""}
        />
        {watch("type") !== "ph" && (
          <Controller
            control={control}
            name="is_real_time_result"
            render={({ field: { onChange, onBlur, value } }) => (
              <Flex gap={3} alignItems={"center"}>
                <Text fontSize={"md"} fontWeight={"semibold"}>
                  Is Real Time Result?
                </Text>
                <Switch
                  onChange={e => onChange(e.target.checked)}
                  onBlur={onBlur}
                  isChecked={value}
                />
              </Flex>
            )}
          />
        )}
        {!watch("is_real_time_result") && (
          <FormControl
            control={"input"}
            label={"Scheduled Result Time"}
            type={"datetime-local"}
            name={"scheduled_result_time"}
            placeholder={""}
            register={register}
            variant={"outline"}
            style={{
              minHeight: "35px",
              borderRadius: "9px",
            }}
            required
            width="100%"
            step={1}
            error={errors?.scheduled_result_time?.message ?? ""}
          />
        )}
      </ModalForm>
    </div>
  );
};

export default ExamInfoModal;

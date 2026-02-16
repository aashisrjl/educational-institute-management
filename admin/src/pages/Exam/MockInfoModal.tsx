import { Flex } from "@chakra-ui/react";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import FormControl from "@sikaai/components/form/FormControl";
import {
  IAddMockExam,
  useEditMockExam,
  useGetSingleMock,
  usePostMockExam,
} from "@sikaai/service/service-exam";
import { useGetQuestionSetPerTest } from "@sikaai/service/sikaai-modelSet";
import { useGetAllAdmissionTest } from "@sikaai/service/sikaai-services";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { Dispatch, SetStateAction, useEffect } from "react";
import { useForm } from "react-hook-form";

const initialValue = {
  name: "",
};

const MockInfoModal = ({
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
  const { control, handleSubmit, register, watch, reset } =
    useForm<IAddMockExam>({
      defaultValues: initialValue,
    });

  //React Query
  const addMock = usePostMockExam();
  const { data: singleMock } = useGetSingleMock(updateId ?? "");
  const { mutateAsync: updateExam, isLoading: updateLoading } =
    useEditMockExam();
  const { data: allAdmissionTest } = useGetAllAdmissionTest();
  const { data: questionSetData } = useGetQuestionSetPerTest({
    id: watch("admission_test")?.toString() ?? "",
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

  const onAddMock = async (data: IAddMockExam) => {
    try {
      await addMock.mutateAsync({
        ...data,
      });
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onEditMock = async (data: IAddMockExam) => {
    try {
      await updateExam({ data, id: updateId ?? "" });
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  const onCloseHandler = () => {
    onModalClose();
    setUpdateId("");
    reset({});
  };

  useEffect(() => {
    if (singleMock) {
      reset({
        ...singleMock,
        admission_test: singleMock.admission_test_details.id,
        question_set_id: singleMock.mock_test_set[0]?.question_set,
      });
    }
  }, [singleMock, allAdmissionTest]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={"Mock Exam Setup"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Save"}
        submitHandler={handleSubmit(updateId ? onEditMock : onAddMock)}
        isLoading={addMock.isLoading || updateLoading}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Mock Exam Name"}
            label={"Mock Exam Name"}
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
      </ModalForm>
    </div>
  );
};

export default MockInfoModal;

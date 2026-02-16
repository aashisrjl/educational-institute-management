import {
  Badge,
  Box,
  Button,
  Flex,
  IconButton,
  Input,
  InputGroup,
  Select,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { CrossIcon, GreenTick } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import FormControl from "@sikaai/components/form/FormControl";
import { api } from "@sikaai/service/service-api";
import {
  addResultMarks,
  IExamResultDetail,
  updateResultAttednace,
  updateResultMarks,
  useImportExamResult,
} from "@sikaai/service/service-exam";
import { sikaai_colors } from "@sikaai/theme/color";
import { formatDate } from "@sikaai/utils/date";
import { ExamType } from "@sikaai/utils/enum/Subject";
import {
  ErrorResponseData,
  responseErrorHandler,
} from "@sikaai/utils/ErrorHandle";
import { ChangeEvent, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "react-query";
import { useParams } from "react-router-dom";
import { CellProps } from "react-table";

const defaultValues = {
  file: null as FileList | null,
};

function MarksInput({
  result_id,
  exam_id,
  user_id,
  onSuccess,
  isDisabled,
  marks_obtained,
}: {
  result_id?: string;
  exam_id?: string;
  user_id?: string;
  onSuccess: () => void;
  marks_obtained: string;
  isDisabled: boolean;
}) {
  const [marks, setMarks] = useState(marks_obtained ?? "N/A");
  const [show, setShow] = useState(true);
  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    setMarks(event.target.value);

  const onSubmit = async () => {
    try {
      if (result_id) {
        await updateResultMarks({ result_id, data: { marks } });
      } else {
        await addResultMarks({
          marks,
          exam: exam_id,
          user: user_id,
        });
      }
      setShow(!show);
      onSuccess();
    } catch (error) {
      responseErrorHandler(error as ErrorResponseData);
    }
  };

  return (
    <InputGroup size="sm" maxWidth={"300px"} alignItems={"center"}>
      <Input
        pr="4.5rem"
        placeholder="Enter Marks"
        onChange={handleChange}
        value={marks}
        onFocus={() => {
          setMarks(marks_obtained);
          setShow(false);
        }}
        type="number"
        step="0.01"
        backgroundColor={show ? "gray.100" : ""}
        isDisabled={isDisabled}
      />
      {!show && !isDisabled && (
        <Flex alignItems={"center"}>
          <IconButton
            onClick={onSubmit}
            variant="ghost"
            aria-label="Tick Button"
            p={0}
            w={0}
            icon={<GreenTick />}
          />

          <IconButton
            onClick={() => setShow(true)}
            variant="ghost"
            aria-label="Cross Button"
            icon={<CrossIcon />}
            p={0}
            w={0}
          />
        </Flex>
      )}
    </InputGroup>
  );
}

function AttendanceSelect({
  result_id,
  onSuccess,
  has_attempted,
}: {
  result_id?: string;
  onSuccess: () => void;
  has_attempted: boolean;
}) {
  const [attempt, setAttempt] = useState(has_attempted);
  const onSubmit = async (value: string) => {
    try {
      await updateResultAttednace({
        id: result_id ?? "",
        has_attempted: value,
      });
      onSuccess();
    } catch (error) {
      responseErrorHandler(error as ErrorResponseData);
    }
  };

  return (
    <Select
      width={"150px"}
      height={"30px"}
      bg={attempt ? "green.200" : "red.200"}
      borderColor={attempt ? "green.200" : "red.200"}
      color={attempt ? "green.600" : "red.600"}
      defaultValue={`${attempt}`}
      onChange={e => {
        setAttempt(!attempt);
        onSubmit(e.target.value);
      }}
    >
      <option value="true">Present</option>
      <option value="false"> Absent</option>
    </Select>
  );
}

const PhysicalResult = ({
  data,
  is_published,
}: {
  data: IExamResultDetail;
  is_published: boolean;
}) => {
  const [searchValue, setSearchValue] = useState("");
  const { register, handleSubmit, reset } = useForm({
    defaultValues,
  });
  const { exam_id } = useParams<{ exam_id: string }>();

  const { mutateAsync: importExamResult, isLoading } = useImportExamResult();

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const queryClient = useQueryClient();
  const onSuccess = () => {
    queryClient.invalidateQueries(api.exams.resultDetails);
  };
  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Student ID",
        accessor: "student_id",
      },
      {
        Header: "Student Name",
        accessor: "student_name",
      },
      {
        Header: "Exam Date",
        accessor: "exam_date",
      },
      {
        Header: "Attendance",
        accessor: "has_attempted",
        Cell: ({
          row,
        }: CellProps<{
          has_attempted: boolean;
          marks_obtained: string;
          id: string;
          user_id: string;
        }>) => {
          const { has_attempted, id } = row.original;
          return (
            <>
              {is_published ? (
                <Badge
                  borderRadius={"7px"}
                  colorScheme={has_attempted ? "green" : "red"}
                  px={6}
                  py={1}
                >
                  {has_attempted ? "Present" : "Absent"}
                </Badge>
              ) : (
                <AttendanceSelect
                  has_attempted={has_attempted}
                  result_id={id}
                  onSuccess={onSuccess}
                />
              )}
            </>
          );
        },
      },

      {
        Header: "Mark Obtained",
        accessor: "marks_obtained",
        Cell: ({
          row,
        }: CellProps<{
          marks_obtained: string;
          has_attempted: boolean;

          result_id: string;
          user_id: string;
        }>) => {
          const { marks_obtained, result_id, user_id, has_attempted } =
            row.original;

          if (is_published) return marks_obtained ?? "N/A";
          return (
            <MarksInput
              exam_id={data.exam_id}
              result_id={result_id}
              user_id={user_id}
              onSuccess={onSuccess}
              marks_obtained={marks_obtained?.toString() ?? ""}
              isDisabled={!has_attempted}
            />
          );
        },
      },
    ],
    []
  );

  const onSubmitHandler = async (data: typeof defaultValues) => {
    try {
      await importExamResult({
        file: data.file?.[0] || null,
        id: exam_id ?? "",
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onCloseHandler = () => {
    onModalClose();
    reset({});
  };

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={"Bulk Update Result"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Update"}
        submitHandler={handleSubmit(onSubmitHandler)}
        isLoading={isLoading}
      >
        <FormControl
          control={"file"}
          size="md"
          register={register}
          name={"file"}
          placeholder={"Upload File"}
          label={"Upload Result File"}
          isRequired
          borderRadius="6px"
          accept=".csv"
        />
      </ModalForm>

      <BreadCrumb
        items={[
          {
            name: is_published ? "Published" : "Unpublished",
            route: "",
          },
        ]}
        title={{
          name: "Physical Result",
          route: "",
        }}
      />
      <Flex
        bgColor={sikaai_colors.white}
        mb={4}
        p={4}
        borderRadius={"7px"}
        justifyContent={"space-between"}
        fontSize={14}
        textAlign="center"
        color={sikaai_colors.gray_text}
      >
        <VStack>
          <Text>Exam Name</Text>
          <Text>{data?.exam_name}</Text>
        </VStack>
        <VStack>
          <Text>University Name</Text>
          <Text>{data?.university}</Text>
        </VStack>
        <VStack>
          <Text>Set Name</Text>
          <Text>{data?.question_set}</Text>
        </VStack>
        <VStack>
          <Text>Total Number of Students</Text>
          <Text>{data?.count}</Text>
        </VStack>
        <VStack>
          <Text>Examination Date</Text>
          <Text>{formatDate(data?.exam_date ?? "", false)}</Text>
        </VStack>
        <VStack>
          <Text>Exam Type</Text>
          <Text>{ExamType[data?.exam_type as keyof typeof ExamType]}</Text>
        </VStack>
      </Flex>

      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {/* <Button onClick={onModalOpen}>Upload Marks</Button> */}
        <DataTable
          data={data?.exam_student_results || []}
          loading={false}
          columns={columns}
          toCSV
          CSVName={`${data?.exam_name}`}
          isSearch
          searchText={searchValue}
          setSearchValue={setSearchValue}
          BulkButton={<Button onClick={onModalOpen}>Upload Marks</Button>}
        />
      </Box>
    </div>
  );
};

export default PhysicalResult;

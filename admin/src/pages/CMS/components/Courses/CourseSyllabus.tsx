import { useLocation } from "react-router-dom";
import { getTypeId, titleCase } from "@sikaai/utils/string";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  Flex,
  Stack,
  Tab,
  TabIndicator,
  TabList,
  Tabs,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import FormControl from "@sikaai/components/form/FormControl";
import {
  useAddSyllabus,
  useAddSyllabusDetail,
  useDeleteSyllabus,
  useGetSyllabusDetail,
  useGetSyllabusList,
  useGetSyllabusListDetail,
  useUpdateSyllabusDetail,
} from "@sikaai/service/service-syllabus";
import { useEffect, useMemo, useState } from "react";
import { CellProps } from "react-table";
import TableActions from "@sikaai/components/common/table/TableActions";
import DataTable from "@sikaai/components/common/table";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import { sikaai_colors } from "@sikaai/theme/color";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";

const initialValue = {
  total_credit_hours: "",
  type: "",
  total_level_count: "",
  course: "",
};

const listInitalValue = {
  syllabus: "",
  level_no: "",
  subject_name: "",
  subject_code: "",
  credit_hour: "",
};

export const CourseSyllabus = () => {
  const location = useLocation();
  const [tabIndex, setTabIndex] = useState(0);
  const { register, control, watch, handleSubmit, reset } = useForm({
    defaultValues: initialValue,
  });
  const listForm = useForm({
    defaultValues: listInitalValue,
  });
  const [updateId, setUpdateId] = useState("");

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();
  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();
  const { id } = getTypeId(location.pathname);
  const { mutateAsync, isLoading: detailLoading } = useAddSyllabusDetail();
  const { data: detailData } = useGetSyllabusDetail(id);
  const { data: tableData, isLoading: isDataLoading } = useGetSyllabusList({
    syllabus_id: detailData?.id,
    level_id: `${tabIndex + 1}`,
  });
  const { data: singleDetail } = useGetSyllabusListDetail(updateId);
  const { mutateAsync: updateList, isLoading: updateLoading } =
    useUpdateSyllabusDetail();
  const { mutateAsync: addSyllabus, isLoading: addLoading } = useAddSyllabus();
  const { mutateAsync: deleteMutation, isLoading: deleteLoading } =
    useDeleteSyllabus();

  const levelOptions = Array.from(
    { length: Number(detailData?.total_level_count) ?? 0 },
    (_, i) => i
  ).map((_, index) => ({
    label: `${titleCase(watch("type"))} ${index + 1}`,
    value: `${index + 1}`,
  }));

  const initData = useInitData();

  const isDisabled = isPermissionAvailable({
    data: initData?.data?.permissions["course_cms"],
    permission: "update",
  })
    ? false
    : true;

  const onAddSyllabusDetail = async (data: typeof initialValue) => {
    await mutateAsync({
      data: { ...data, course: id },
      id,
    });
  };

  const onUpdateSyllabusList = async (data: typeof listInitalValue) => {
    await updateList({
      data: { ...data, syllabus: detailData?.id },
      id: updateId,
    });
    onCloseHandler();
  };

  const onAddSyllabus = async (data: typeof listInitalValue) => {
    await addSyllabus({ data: { ...data, syllabus: detailData?.id } });
    onCloseHandler();
  };

  const onDeleteSyllabus = async (id: string) => {
    await deleteMutation(id);
    onCloseHandler();
  };

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Subject Name",
        accessor: "subject_name",
      },
      {
        Header: "Credit Hours",
        accessor: "credit_hour",
      },
      {
        Header: "Level",
        accessor: "level_no",
      },
      {
        Header: "Code",
        accessor: "subject_code",
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.id);
            onModalOpen();
          };
          const onDelete = () => {
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  data: initData?.data?.permissions["course_cms"],
                  permission: "update",
                  ActionFunction: onEdit,
                })}
                onDelete={tableActionPermission({
                  data: initData?.data?.permissions["course_cms"],
                  permission: "update",
                  ActionFunction: onDelete,
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [isDataLoading, initData]
  );

  const onCloseHandler = () => {
    listForm.reset({});
    setUpdateId("");
    onModalClose();
    onDeleteClose();
  };

  useEffect(() => {
    if (detailData) {
      reset({
        total_credit_hours: detailData.total_credit_hours,
        total_level_count: detailData.total_level_count,
        type: detailData.type,
      });
    }
  }, [detailData]);

  useEffect(() => {
    if (singleDetail) {
      listForm.reset({
        credit_hour: singleDetail.credit_hour,
        level_no: singleDetail.level_no,
        subject_code: singleDetail.subject_code,
        subject_name: singleDetail.subject_name,
      });
    }
  }, [singleDetail]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Syllabus Detail" : "Add Syllabus Detail"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={listForm.handleSubmit(
          updateId ? onUpdateSyllabusList : onAddSyllabus
        )}
      >
        <FormControl
          control={"input"}
          size="md"
          register={listForm.register}
          name={"subject_name"}
          placeholder={"Enter Name"}
          label={"Name"}
          isRequired
          borderRadius="6px"
        />
        <FormControl
          control={"input"}
          size="md"
          register={listForm.register}
          name={"subject_code"}
          placeholder={"Enter Code"}
          label={"Code"}
          isRequired
          borderRadius="6px"
        />

        <FormControl
          control={"input"}
          size="md"
          register={listForm.register}
          name={"credit_hour"}
          placeholder={"Enter Credit Hour"}
          label={"Credit Hour"}
          isRequired
          borderRadius="6px"
          type="number"
          step=".01"
          min={1}
          onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
            e.target instanceof HTMLElement && e.target.blur()
          }
        />

        <FormControl
          control="select"
          options={levelOptions}
          label={`Choose Level`}
          name={"level_no"}
          placeholder={"Enter Level"}
          register={listForm.register}
          isRequired
        />
      </ModalForm>

      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteSyllabus(updateId)}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          width={"100%"}
          flexDirection={"column"}
        >
          <WarningYellow />
          <Text fontSize={"24px"} fontWeight={"bold"}>
            Are you sure?
          </Text>
          <Text fontSize={"sm"} color={"gray"}>
            You will not be able to recover it.
          </Text>
        </Box>
      </ModalForm>

      <Box mt={4}>
        <form onSubmit={handleSubmit(onAddSyllabusDetail)}>
          <Flex gap={4}>
            <FormControl
              control={"select"}
              options={[
                { label: "Semester", value: "semester" },
                { label: "Year", value: "year" },
                { label: "Trimester", value: "trimester" },
              ]}
              size={"md"}
              name={"type"}
              label={"Type"}
              placeholder={"Pick Type"}
              register={register}
              selectControl={control}
              isRequired
              isDisabled={isDisabled}
            />
            <FormControl
              control={"input"}
              size="lg"
              register={register}
              name={"total_level_count"}
              placeholder={`Enter Level`}
              label={`Level (${watch("type") || "semester"}) `}
              isRequired
              type="number"
              min={1}
              max={20}
              isDisabled={isDisabled}
              onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
                e.target instanceof HTMLElement && e.target.blur()
              }
            />
            <FormControl
              control={"input"}
              size="lg"
              register={register}
              name={"total_credit_hours"}
              placeholder={"Enter Total Credit Hours"}
              label={"Total Credit Hours"}
              isRequired
              type="number"
              min={1}
              isDisabled={isDisabled}
              onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
                e.target instanceof HTMLElement && e.target.blur()
              }
            />
          </Flex>
          <Flex justifyContent={"start"} mt={4}>
            <Button
              type="submit"
              isLoading={detailLoading}
              isDisabled={isDisabled}
            >
              Submit
            </Button>
          </Flex>
        </form>
      </Box>
      {!isDisabled && (
        <Flex justifyContent={"end"}>
          <Button leftIcon={<PlusIcon />} width={"auto"} onClick={onModalOpen}>
            Add Course Syllabus
          </Button>
        </Flex>
      )}
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Tabs
          position="relative"
          index={tabIndex}
          onChange={setTabIndex}
          isLazy
        >
          <TabList>
            {Array.from(
              { length: Number(detailData?.total_level_count) ?? 0 },
              (_, i) => i
            ).map((e, index) => (
              <Tab key={e} _selected={{ color: sikaai_colors.primary_500 }}>
                {`${titleCase(watch("type"))} ${index + 1}`}
              </Tab>
            ))}
          </TabList>
          <TabIndicator
            mt="-1.5px"
            height="2px"
            bg={sikaai_colors.primary_500}
            borderRadius="1px"
          />
        </Tabs>
      </Box>
      <DataTable
        data={tableData || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        //   searchText={searchValue}
        //   setSearchValue={setSearchValue}
      />
    </div>
  );
};

import {
  Badge,
  Box,
  Button,
  Flex,
  Spinner,
  Stack,
  Switch,
  Tab,
  TabIndicator,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetAdmissionTest,
  useGetUniversityList,
  usePostAdmission,
  useUpdateSingleAdmission,
} from "@sikaai/service/sikaai-services";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CellProps } from "react-table";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { sikaai_colors } from "@sikaai/theme/color";
import { PlusIcon } from "@sikaai/assets/svgs";
import { useGetCourseList } from "@sikaai/service/sikaai-course";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { useGetEdcationLevel } from "@sikaai/service/service-university";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useAddTabParams } from "@sikaai/hooks/useAddTabParams";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { useInitData } from "@sikaai/context/index";

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Test Name is field is required.")
    .max(100, "Test Name should not be more than 100 characters"),
  code: Yup.string()
    .required("Test Code is required.")
    .max(50, "Test Code should not be more than 50 characters"),
  course_id: Yup.array()
    .of(
      Yup.object().shape({
        value: Yup.string().required(),
        label: Yup.string().required(),
      })
    )
    .required("Please select course")
    .min(1, "Please select course"),
  full_marks: Yup.number()
    .required("Full marks are required")
    .typeError("Full marks is required")
    .positive("Full marks must be a positive number"),
  pass_marks: Yup.number()
    .required("Pass marks is required")
    .typeError("Pass marks is required")
    .positive("Pass marks must be a positive number")
    .when("full_marks", (full_marks, schema) => {
      return schema.max(
        full_marks as any,
        "Pass marks cannot be greater than full marks"
      );
    }),
});

const initialValue = {
  name: "",
  code: "",
  description: "",
  university: 0,
  full_marks: "",
  pass_marks: "",
  is_negative_marking: true,
  negative_marking_percentage: "",
  course_id: [],
  education_level: "",
};

const AdmissionTest = () => {
  const [searchValue, setSearchValue] = useState("");
  const { setParams, indexTab } = useAddTabParams({ tabKey: "tab" });

  const initData = useInitData();

  const {
    reset,
    handleSubmit,
    register,
    control,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });

  const [isEdit, setEdit] = useState(false);
  const [updateId, setUpdateId] = useState("");
  const navigate = useNavigate();
  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const [tabIndex, setTabIndex] = useState(indexTab);

  // React queries
  const { data: tableData, isLoading: tableLoading } = useGetUniversityList();
  const addAdmission = usePostAdmission();
  const { data: courseList } = useGetCourseList({
    enabled: isModalOpen,

    search: searchValue,
    course_type: "admission_test",
    // university_id: tableData ? tableData[tabIndex].id : "",
  });
  // const { mutateAsync: deleteAdmission } = useDeleteAdmissionTest();
  const { data: singleAdmission } = useGetAdmissionTest(updateId);
  const { mutateAsync: updateAdmission, isLoading: updateLoading } =
    useUpdateSingleAdmission();

  const { data: educationLevel } = useGetEdcationLevel();

  // React queries end

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Exam Name",
        accessor: "name",
      },
      {
        Header: "Code",
        accessor: "code",
      },
      {
        Header: "Full Marks",
        accessor: "full_marks",
      },
      {
        Header: "Pass Marks",
        accessor: "pass_marks",
      },

      {
        Header: "Is Negative Marking",
        accessor: "is_negative_marking",
        Cell: ({ row }: CellProps<{ is_negative_marking: boolean }>) => {
          const negative_marking = row?.original?.is_negative_marking;
          return (
            <Badge
              colorScheme={negative_marking ? "green" : "red"}
              p={1.5}
              borderRadius={"6px"}
              textAlign={"center"}
              w={"70px"}
            >
              {negative_marking ? "Yes" : "No"}
            </Badge>
          );
        },
      },

      {
        Header: "Negative Marking (%)",
        accessor: "negative_marking_percentage",
        Cell: ({ value }: { value: string }) => {
          return value ?? "-";
        },
      },

      {
        Header: "Description",
        accessor: "description",
        Cell: ({ value }: { value: string }) => {
          return getDescription(value);
        },
      },

      {
        Header: "Actions",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.id);
            setEdit(true);
            onModalOpen();
          };
          const onSectionView = () =>
            navigate(
              `${NAVIGATION_ROUTES.ADMISSION_TEST}/section/${row.original?.id}`,

              {
                state: {
                  university: {
                    id: tableData && tableData[tabIndex]?.id,
                    name: tableData && tableData[tabIndex]?.name,
                  },
                  testName: row.original?.name,
                },
              }
            );
          // const onDelete = () => {
          //   onDeleteAdmission(row.original?.id);
          // };
          const onQuestionSet = () =>
            navigate(
              `${NAVIGATION_ROUTES.ADMISSION_TEST}/questionset/${row.original?.id}`,

              {
                state: {
                  university: {
                    id: tableData && tableData[tabIndex]?.id,
                    name: tableData && tableData[tabIndex]?.name,
                  },
                  testName: row.original?.name,
                },
              }
            );

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions["admission_test"],
                })}
                // onDelete={onDelete}
                onQuestionSet={onQuestionSet}
                onSectionView={onSectionView}
              />
            </Stack>
          );
        },
      },
    ],
    [tableLoading, tableData, tabIndex]
  );

  // formatSelectOPtions
  const courseOptions = formatSelectOptions({
    data: tableData
      ? courseList?.filter(e => e.university === +tableData[tabIndex].id)
      : [],
    labelKeys: ["name"],
    valueKey: "id",
  });

  const educationOptions = formatSelectOptions({
    data: educationLevel ?? [],
    labelKeys: ["name"],
    valueKey: "id",
  });

  const onAddAdmission = async (data: typeof initialValue) => {
    try {
      await addAdmission.mutateAsync({
        ...data,
        negative_marking_percentage: data.is_negative_marking
          ? data.negative_marking_percentage
          : "0",
        course_id: data?.course_id?.map(({ value }) => +value),
        university: tableData ? +tableData[tabIndex].id : 0,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateAdmission = async (data: typeof initialValue) => {
    try {
      await updateAdmission({
        id: updateId,
        data: {
          ...data,
          negative_marking_percentage: data.is_negative_marking
            ? data.negative_marking_percentage
            : "0",
          course_id: data?.course_id?.map(({ value }) => +value),
          university: tableData ? +tableData[tabIndex].id : 0,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (singleAdmission) {
      const {
        code,
        course_id,
        description,
        full_marks,
        is_negative_marking,
        name,
        negative_marking_percentage,
        pass_marks,
        education_level,
      } = singleAdmission;
      reset({
        code: code,
        name: name,
        description: description,
        full_marks: full_marks,
        pass_marks: pass_marks,
        is_negative_marking: is_negative_marking,
        education_level,
        negative_marking_percentage: is_negative_marking
          ? negative_marking_percentage
          : "",
        course_id: courseOptions.filter((item: any) =>
          course_id?.includes(item.value)
        ),
      });
    }
  }, [updateId, isEdit, singleAdmission]);

  const onCloseHandler = () => {
    reset(initialValue);
    setUpdateId("");
    setEdit(false);
    onModalClose();
  };
  const handleTabsChange = (index: number) => {
    setParams({ value: index });
    setTabIndex(index);
  };

  if (tableLoading)
    return (
      <Flex minHeight={"90vh"} justifyContent={"center"} alignItems={"center"}>
        <Spinner />;
      </Flex>
    );

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={isEdit ? "Edit Admission Test" : "Add Admission Test"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addAdmission.isLoading}
        submitHandler={handleSubmit(
          isEdit ? onUpdateAdmission : onAddAdmission
        )}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Test Name"}
            label={"Test Name"}
            isRequired
            borderRadius="6px"
            error={errors?.name?.message ?? ""}
          />
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"code"}
            placeholder={"Enter Test Code"}
            label={"Test Code"}
            isRequired
            borderRadius="6px"
          />
        </Flex>
        {courseOptions && (
          <FormControl
            control={"multiSelect"}
            options={courseOptions}
            size={"md"}
            name={"course_id"}
            label={"Course"}
            placeholder={"Pick Course"}
            register={register}
            selectControl={control}
            multiValue={[1]}
            isRequired
          />
        )}
        <Flex gap={4}>
          <FormControl
            control={"input"}
            type="number"
            size="sm"
            register={register}
            name={"full_marks"}
            placeholder={"Enter Full Marks"}
            label={"Full Marks"}
            isRequired
            formControlWidth="auto"
            width="150px"
            borderRadius="6px"
            step="1"
            min={0}
            error={errors?.full_marks?.message ?? ""}
          />
          <FormControl
            control={"input"}
            size="sm"
            type="number"
            step="1"
            register={register}
            name={"pass_marks"}
            placeholder={"Enter Pass Marks"}
            label={"Pass Marks"}
            isRequired
            formControlWidth="auto"
            width="150px"
            borderRadius="6px"
            min={0}
            error={errors?.pass_marks?.message ?? ""}
          />
          <FormControl
            control={"select"}
            options={educationOptions}
            size={"md"}
            name={"education_level"}
            label={"Education Level"}
            placeholder={"Pick Education Level"}
            register={register}
            selectControl={control}
          />
        </Flex>

        <Flex alignItems={"center"} gap={5}>
          <Box>
            <Controller
              control={control}
              name="is_negative_marking"
              render={({ field: { onChange, onBlur, value } }) => (
                <Flex gap={3} alignItems={"center"}>
                  <Switch
                    colorScheme={"orange"}
                    onChange={e => onChange(e.target.checked)}
                    onBlur={onBlur}
                    isChecked={value}
                  />
                  <Text fontSize={"md"} fontWeight={"semibold"}>
                    Negative Marking{" "}
                  </Text>
                </Flex>
              )}
            ></Controller>
          </Box>
          <Box flexGrow={1}>
            {watch("is_negative_marking") && (
              <FormControl
                control={"input"}
                size="sm"
                register={register}
                type="number"
                name={"negative_marking_percentage"}
                placeholder={"Enter Negative Markings"}
                label={"Negative Marking ( % )"}
                isRequired
                formControlWidth="auto"
                borderRadius="6px"
                min={0}
                max={100}
              />
            )}
          </Box>
        </Flex>
        <FormControl
          control={"textArea"}
          size="sm"
          register={register}
          name={"description"}
          placeholder={"Enter Test Description"}
          label={"Description"}
          isRequired
          borderRadius="6px"
        />
      </ModalForm>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Tabs
          index={tabIndex}
          onChange={handleTabsChange}
          position="relative"
          colorScheme={sikaai_colors.primary_500}
          defaultIndex={1}
          // variant={"unstyled"}
        >
          <Flex
            overflowX={"scroll"}
            overflowY={"visible"}
            width={"100%"}
            css={{
              "&::-webkit-scrollbar": {
                width: "0px",
                height: "0px",
              },
            }}
          >
            <TabList>
              {tableData?.map(item => (
                <Tab key={item.id}>{item.name}</Tab>
              ))}
            </TabList>
          </Flex>
          <TabIndicator
            mt="-1.5px"
            height="2px"
            bg={sikaai_colors.primary_500}
            borderRadius="1px"
          />
          {isPermissionAvailable({
            permission: "write",
            data: initData?.data?.permissions["admission_test"],
          }) && (
            <Flex mt={5} justifyContent={"end"}>
              <Button
                width={"auto"}
                leftIcon={<PlusIcon />}
                onClick={onModalOpen}
              >
                Add Admission Test
              </Button>
            </Flex>
          )}
          <TabPanels>
            {tableData?.map(item => (
              <TabPanel key={item.id}>
                {tableData && (
                  <DataTable
                    data={tableData[tabIndex]?.admission_tests || []}
                    loading={tableLoading}
                    columns={columns}
                    onAction={onModalOpen}
                    searchText={searchValue}
                    setSearchValue={setSearchValue}
                    isSearch
                  />
                )}
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </Box>
    </>
  );
};

export default AdmissionTest;

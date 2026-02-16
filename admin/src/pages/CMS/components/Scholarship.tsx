import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import {
  useAddScholarship,
  useDeteleScholarship,
  useGetCollegeScholarship,
  useGetCourseByCollege,
  useGetLevelBySchool,
  useGetScholarshipDetail,
  useUpdateSingleScholarship,
} from "@sikaai/service/service-scholarship";
import { sikaai_colors } from "@sikaai/theme/color";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { getTypeId } from "@sikaai/utils/string";
import { format } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  classification_id: "",
  classification_type: "",
  title: "",
  deadline: "",
  description: "",
  college_id: "",
};

export const Scholarship = ({ code }: { code: string }) => {
  const { register, reset, handleSubmit, control } = useForm({
    defaultValues: initialValue,
  });
  const { id, type } = getTypeId(location.pathname);

  const initData = useInitData();

  const { data: courseList } = useGetCourseByCollege({ id, type });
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

  const { data: tableData, isLoading: isDataLoading } =
    useGetCollegeScholarship({ id, type });
  const { data: singleScholarship } = useGetScholarshipDetail(updateId);
  const { mutateAsync: updateScholarship, isLoading: updateLoading } =
    useUpdateSingleScholarship();
  const { mutateAsync: addScholarship, isLoading: addLoading } =
    useAddScholarship();
  const { mutateAsync: deleteScholarship, isLoading: deleteLoading } =
    useDeteleScholarship();
  const { data: levelList } = useGetLevelBySchool({
    type,
  });

  const courseOptions = formatSelectOptions({
    data: courseList ?? [],
    labelKeys: ["name"],
    valueKey: "id",
  });

  const levelOptions = formatSelectOptions({
    data: levelList ?? [],
    labelKeys: ["name"],
    valueKey: "id",
  });

  const onAddScholarship = async (data: typeof initialValue) => {
    try {
      await addScholarship({
        data: {
          ...data,
          classification_type: type === "college" ? "course" : "level",
        },
        id,
        type,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateScholarship = async (data: typeof initialValue) => {
    try {
      await updateScholarship({
        id: updateId,
        data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteScholarship = async (id: string) => {
    try {
      await deleteScholarship(id);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Title",
        accessor: "title",
      },
      {
        Header: "Deadline",
        accessor: "deadline",
      },
      {
        Header: "Scholarship Description",
        accessor: "description",
        Cell: ({ row }: CellProps<{ description: string }>) => {
          return <Text noOfLines={2}>{row?.original?.description}</Text>;
        },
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
                  data: initData?.data?.permissions[cmsPermissions[type]],
                  ActionFunction: onEdit,
                  permission: "update",
                })}
                onDelete={tableActionPermission({
                  data: initData?.data?.permissions[cmsPermissions[type]],
                  ActionFunction: onDelete,
                  permission: "update",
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
    reset({});
    setUpdateId("");
    onModalClose();
    onDeleteClose();
  };

  useEffect(() => {
    if (singleScholarship) {
      reset({
        classification_id: singleScholarship.classification_id,
        deadline: singleScholarship.deadline,
        description: singleScholarship.description,
        title: singleScholarship.title,
      });
    }
  }, [singleScholarship]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Scholarship" : "Add Scholarship"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(
          updateId ? onUpdateScholarship : onAddScholarship
        )}
      >
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"title"}
          placeholder={"Enter Title"}
          label={"Title"}
          isRequired
          borderRadius="6px"
        />

        <FormControl
          control={"select"}
          options={type === "college" ? courseOptions : levelOptions}
          size={"md"}
          name={"classification_id"}
          label={type === "college" ? "Course" : "Level"}
          placeholder={`Pick ${type === "college" ? "Course" : "Level"}`}
          register={register}
          selectControl={control}
          isRequired
        />
        <FormControl
          control={"input"}
          label={"Deadline"}
          type={"date"}
          name={"deadline"}
          placeholder={""}
          register={register}
          variant={"outline"}
          style={{
            minHeight: "35px",
            borderRadius: "9px",
          }}
          required
          width="100%"
          min={format(new Date(), "yyyy-MM-dd")}
        />
        <FormControl
          control={"textArea"}
          size="md"
          register={register}
          name={"description"}
          placeholder={"Enter Scholarship Description"}
          label={"Scholarship Description"}
          isRequired
          borderRadius="6px"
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
        submitHandler={() => onDeleteScholarship(updateId)}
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

      <TitleComponent code={code} id={id} type={type} heading="Scholarship" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Scholarship list
        </Text>
        {isPermissionAvailable({
          data: initData?.data?.permissions[cmsPermissions[type]],
          permission: "update",
        }) && (
          <Flex justifyContent={"end"}>
            <Button
              leftIcon={<PlusIcon />}
              width={"auto"}
              onClick={onModalOpen}
            >
              Add Scholarship
            </Button>
          </Flex>
        )}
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

import {
  Box,
  Button,
  HStack,
  Spinner,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetAllAdmissionTest,
  useGetLmsAdmissionTest,
  useUpdateSingleAdmission,
} from "@sikaai/service/sikaai-services";
import { sikaai_colors } from "@sikaai/theme/color";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { generatePath, useNavigate } from "react-router-dom";
import { CellProps } from "react-table";

const initialValue = {
  admissionId: "",
};

const LMSAdmission = () => {
  const { register, control, handleSubmit, reset } = useForm({
    defaultValues: initialValue,
  });

  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState("");

  const [updateId, setUpdateId] = useState("");

  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  // React queries
  const { data: admissionTestList } = useGetAllAdmissionTest();

  const { data: tableData, isFetching: tableDataFetching } =
    useGetLmsAdmissionTest();
  const { mutateAsync: updateAdmission, isLoading: updateLoading } =
    useUpdateSingleAdmission(true);

  // React queries end

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },
      {
        Header: "Name",
        accessor: "name",
      },
      {
        Header: "Code",
        accessor: "code",
      },
      {
        Header: "University",
        accessor: "university_name",
      },

      {
        Header: "Description",
        accessor: "description",
        Cell: ({ value }: { value: string }) => {
          return getDescription(value);
        },
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onView = () => {
            navigate(
              generatePath(NAVIGATION_ROUTES.LMSADMISSIONDETAIL, {
                admission_id: row?.original?.id,
              }),
              {
                state: {
                  name: row?.original?.name,
                },
              }
            );
          };
          const onDelete = () => {
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions onView={onView} onDelete={onDelete} />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching]
  );

  const onUpdateAdmission = async ({
    is_lms,
    admissionId,
  }: {
    is_lms: boolean;
    admissionId: string;
  }) => {
    try {
      await updateAdmission({
        id: admissionId,
        data: { is_lms },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onCloseHandler = () => {
    setUpdateId("");
    reset({ admissionId: "" });
    onModalClose();
    onDeleteClose();
  };

  const admissionOption = formatSelectOptions({
    data: admissionTestList,
    labelKeys: ["name"],
    valueKey: "id",
  });

  tableDataFetching && <Spinner />;

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={`Add LMS Admission Test`}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading}
        submitHandler={handleSubmit(({ admissionId }) =>
          onUpdateAdmission({ is_lms: true, admissionId })
        )}
      >
        <FormControl
          control={"select"}
          options={admissionOption ?? []}
          size={"md"}
          name={"admissionId"}
          placeholder={"Admission Test"}
          register={register}
          selectControl={control}
        />
      </ModalForm>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={updateLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() =>
          onUpdateAdmission({ is_lms: false, admissionId: updateId })
        }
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

      <BreadCrumb
        title={{
          name: "LMS",
          route: "",
        }}
        items={[
          {
            name: "Admission Test Data",
            route: "",
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <HStack justifyContent={"end"} w={"100%"} position={"relative"} px={4}>
          <Button
            leftIcon={<PlusIcon />}
            width={"auto"}
            position={"absolute"}
            top={4}
            onClick={onModalOpen}
          >
            Add Admission Test
          </Button>
        </HStack>
        <DataTable
          data={tableData || []}
          loading={tableDataFetching}
          columns={columns}
          searchText={searchValue}
          setSearchValue={setSearchValue}
          isSearch
        />
      </Box>
    </>
  );
};

export default LMSAdmission;

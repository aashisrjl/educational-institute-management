import { useForm } from "react-hook-form";
import { TitleComponent } from "./TitleComponent";
import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { sikaai_colors } from "@sikaai/theme/color";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import FormControl from "@sikaai/components/form/FormControl";
import { useEffect, useMemo, useState } from "react";
import { CellProps } from "react-table";
import TableActions from "@sikaai/components/common/table/TableActions";
import DataTable from "@sikaai/components/common/table";
import { useLocation } from "react-router-dom";
import { getTypeId } from "@sikaai/utils/string";
import {
  useAddFAQ,
  useDeleteFAQ,
  useGetAllFAQ,
  useGetSinlgeFAQ,
  useUpdateSingleFAQ,
} from "@sikaai/service/service-faq";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  question_text: "",
  answer_text: "",
};

const validationSchema = Yup.object({
  answer_text: Yup.string()
    .required("Answer Text is required.")
    .max(500, "Answer text cannot exceed more than 500 characters"),
  question_text: Yup.string()
    .required("Question Text is required.")
    .max(200, "Question text cannot exceed more than 200 characters"),
});

export const FAQDetails = ({ code }: { code: string }) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });

  const [updateId, setUpdateId] = useState("");
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);

  const initData = useInitData();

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

  const { data: tableData, isLoading: isDataLoading } = useGetAllFAQ({
    id,
    type,
  });
  const { data: singeFAQ } = useGetSinlgeFAQ(updateId);
  const { mutateAsync: updateFAQ, isLoading: updateLoading } =
    useUpdateSingleFAQ();
  const { mutateAsync: addFAQ, isLoading: addLoading } = useAddFAQ({
    id,
    type,
  });
  const { mutateAsync: deleteFAQ, isLoading: deleteLoading } = useDeleteFAQ();

  const onAddFAQ = async (data: typeof initialValue) => {
    try {
      await addFAQ({
        ...data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateFAQ = async (data: typeof initialValue) => {
    try {
      await updateFAQ({
        id: updateId,
        data: { ...data, entity_id: id, entity_type: type },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteFAQ = async (id: string) => {
    try {
      await deleteFAQ(id);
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
        Header: "Question",
        accessor: "question_text",
      },
      {
        Header: "Answer",
        Cell: ({ row }: CellProps<{ answer_text: string }>) => {
          return <Text noOfLines={2}>{row?.original?.answer_text}</Text>;
        },
      },
      // { Header: "Display Order", accessor: "display_order" },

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
                  permission: "update",
                  ActionFunction: onEdit,
                })}
                onDelete={tableActionPermission({
                  data: initData?.data?.permissions[cmsPermissions[type]],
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
    reset({});
    setUpdateId("");
    onModalClose();
    onDeleteClose();
  };

  useEffect(() => {
    if (singeFAQ) {
      reset({
        answer_text: singeFAQ.answer_text,
        question_text: singeFAQ.question_text,
      });
    }
  }, [singeFAQ]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit FAQ Detail" : "Add FAQ Detail"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Edit" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(updateId ? onUpdateFAQ : onAddFAQ)}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"question_text"}
            placeholder={"Enter Question"}
            label={"Question"}
            isRequired
            borderRadius="6px"
            error={errors.question_text?.message || ""}
          />

          {/* <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"display_order"}
            placeholder={"Enter Display Order"}
            label={"Display Order"}
            isRequired
            borderRadius="6px"
          /> */}
        </Flex>

        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"answer_text"}
          placeholder={"Enter Answer"}
          label={"Answer"}
          isRequired
          borderRadius="6px"
          error={errors.answer_text?.message || ""}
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
        submitHandler={() => onDeleteFAQ(updateId)}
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

      <TitleComponent code={code} id={id} type={type} heading="FAQ" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          FAQ lists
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
              Add FAQ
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

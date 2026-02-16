import { Badge, Box, Stack, Text, useDisclosure } from "@chakra-ui/react";
import { WarningYellow } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { sikaai_colors } from "@sikaai/theme/color";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";

import {
  useDeleteAskedQuestion,
  useGetAllQuestions,
  useGetSingleQuestion,
  useUpdateSinlgeQuestion,
} from "@sikaai/service/service-askedquestion";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  answer_text: "",
};

export const AskedQuestion = ({ code }: { code: string }) => {
  const { register, reset, handleSubmit } = useForm({
    defaultValues: initialValue,
  });
  const [updateId, setUpdateId] = useState("");
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);

  const initData = useInitData();

  const isDisabled = isPermissionAvailable({
    data: initData?.data?.permissions[cmsPermissions[type]],
    permission: "update",
  })
    ? false
    : true;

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

  const { data: tableData, isLoading: isDataLoading } = useGetAllQuestions({
    id,
    type,
    enabled: true,
  });
  const { data: singleQuestion } = useGetSingleQuestion(updateId);
  const { mutateAsync: updateFAQ, isLoading: updateLoading } =
    useUpdateSinlgeQuestion();
  const { mutateAsync: deleteFAQ, isLoading: deleteLoading } =
    useDeleteAskedQuestion();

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
        accessor: "ask_text",
      },
      {
        Header: "Replied",
        accessor: "answer_text",
        Cell: ({ row }: CellProps<{ answer_text?: string }>) => {
          const isReplied = row?.original.answer_text;
          return (
            <Badge
              borderRadius={"7px"}
              colorScheme={isReplied ? "green" : "red"}
              px={6}
              py={1}
            >
              {isReplied ? "Replied" : "Not Replied"}
            </Badge>
          );
        },
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onView = () => {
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
                onView={onView}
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
    if (singleQuestion) {
      reset({
        answer_text: singleQuestion.answer_text ?? "",
      });
    }
  }, [singleQuestion]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={"Add Reply"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Add"}
        isLoading={updateLoading}
        isDisabled={isDisabled}
        submitHandler={handleSubmit(onUpdateFAQ)}
      >
        {/* <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"question_text"}
            placeholder={"Enter Question"}
            label={"Question"}
            isRequired
            borderRadius="6px"
          />
        </Flex> */}

        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"answer_text"}
          placeholder={"Enter Reply"}
          label={"Reply"}
          isRequired
          borderRadius="6px"
          isDisabled={isDisabled}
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

      <TitleComponent code={code} id={id} type={type} heading="Q&A" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Question list
        </Text>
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

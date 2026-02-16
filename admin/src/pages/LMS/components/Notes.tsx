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
  useAddNotes,
  useDeleteNotes,
  useGetNotes,
  useGetSingleNote,
  useUpdateSingleNotes,
} from "@sikaai/service/service-notes";
import { sikaai_colors } from "@sikaai/theme/color";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";
import Switch from "@sikaai/components/switch";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useInitData } from "@sikaai/context/index";
import { lmsPermssions } from "@sikaai/utils/enum/Subject";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";

type NotesFormType = {
  name: string;
  description: string;
  file: string | File[];
};

const initialValue = {
  name: "",
  description: "",
  file: "",
};

const validationSchema = Yup.object({
  name: Yup.string().max(200, "Name cannot have more than 200 characters"),
  file: Yup.mixed()
    .required("This field is required")
    .test("required", "This field is required", file => !!file),
});

export const Notes = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });
  const [searchValue, setSearchValue] = useState("");
  const [file, setFile] = useState([]);
  const [updateId, setUpdateId] = useState("");
  const [pageParams, setPageParams] = useState({
    search: "",
    page: 1,
    limit: 20,
  });

  const pageChange = (page: number) => {
    setPageParams({ ...pageParams, page });
  };
  const pageSizeChange = (limit: number) =>
    setPageParams({ ...pageParams, limit, page: 1 });
  const location = useLocation();
  const { id, type } = getTypeId(location.pathname);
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
  const { data: notesData, isLoading: isDataLoading } = useGetNotes({
    entityType: type,
    id,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { data: singeData } = useGetSingleNote({
    id: updateId,
    entityId: id,
    entityType: type,
  });

  const initData = useInitData();

  const { mutateAsync: updateNote, isLoading: updateLoading } =
    useUpdateSingleNotes();
  const { mutateAsync: addNote, isLoading: addLoading } = useAddNotes({
    entity_id: id,
    entity_type: type,
  });
  const { mutateAsync: deleteNote, isLoading: deleteLoading } =
    useDeleteNotes();
  const onAddNote = async (data: NotesFormType) => {
    try {
      await addNote({
        ...data,
        file: data.file[0],
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };
  const onUpdateNote = async (data: NotesFormType) => {
    try {
      await updateNote({
        id: updateId,
        data: {
          ...data,
          entity_id: id,
          entity_type: type,
          file: data.file[0] instanceof File ? file[0] : undefined,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };
  const onDeleteNotes = async (data: {
    id: string;
    entityId: string;
    entityType: string;
  }) => {
    try {
      await deleteNote(data);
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

      { Header: "Name", accessor: "name" },

      { Header: "Description", accessor: "description" },
      ...(isPermissionAvailable({
        data: initData?.data?.permissions[lmsPermssions[type]],
        permission: "update",
      })
        ? [
            {
              Header: "Status",
              accessor: "is_active",
              Cell: ({
                row,
              }: CellProps<{ id: string; is_active: boolean }>) => {
                const switchChecked = row.original?.is_active;
                return (
                  <Switch
                    value={switchChecked}
                    toggleSwitch={e => {
                      handleSwitchChange(e.target.checked, row.original.id);
                    }}
                  />
                );
              },
            },
          ]
        : []),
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
                  data: initData?.data?.permissions[lmsPermssions[type]],
                  permission: "update",
                  ActionFunction: onEdit,
                })}
                onDelete={tableActionPermission({
                  data: initData?.data?.permissions[lmsPermssions[type]],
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
    if (singeData) {
      reset({
        description: singeData.description,
        name: singeData.name,
        file: singeData.file as string,
      });
    }
  }, [singeData]);

  const handleSwitchChange = async (switchdata: boolean, updateId: string) => {
    await updateNote({
      id: updateId,
      data: {
        is_active: switchdata,
        entity_id: id,
        entity_type: type,
      },
    });
  };
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? `Edit Note Detail` : `Add Note Detail`}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(updateId ? onUpdateNote : onAddNote)}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Name"}
            label={"Name"}
            isRequired
            borderRadius="6px"
            error={errors?.name?.message || ""}
          />
        </Flex>
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"description"}
          placeholder={"Enter Description"}
          label={"Description"}
          isRequired
          borderRadius="6px"
        />
        <FormControl
          label="file"
          control={"image"}
          formControl={control}
          name={"file"}
          hasCropper={false}
          isFile={true}
          setImage={setFile}
          accept={{
            "application/pdf": [".pdf"],
          }}
          imagePreview={singeData?.file}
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
        submitHandler={() =>
          onDeleteNotes({ id: updateId, entityId: id, entityType: type })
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
      <TitleComponent
        code="notes"
        id={id}
        type={type === "course" ? "lmscourse" : type}
        heading="Notes"
      />
      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Note lists
        </Text>
        {isPermissionAvailable({
          data: initData?.data?.permissions[lmsPermssions[type]],
          permission: "update",
        }) && (
          <Flex justifyContent={"end"} position={"relative"}>
            <Button
              top={4}
              leftIcon={<PlusIcon />}
              width={"auto"}
              onClick={onModalOpen}
              position={"absolute"}
            >
              Add Note
            </Button>
          </Flex>
        )}
      </Box>
      <DataTable
        data={notesData?.results || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        isSearch
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: notesData?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
      />
    </div>
  );
};

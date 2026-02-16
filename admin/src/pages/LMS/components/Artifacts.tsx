import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import {
  useAddArtifacts,
  useDeleteArtifacts,
  useGetArtifacts,
  useGetSingleArtifacts,
  useUpdateSingleArtifacts,
} from "@sikaai/service/service-artifacts";
import { sikaai_colors } from "@sikaai/theme/color";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";
import * as Yup from "yup";
import { TitleComponent } from "./TitleComponent";
import Switch from "@sikaai/components/switch";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { lmsPermssions } from "@sikaai/utils/enum/Subject";
const validationSchema = Yup.object({
  title: Yup.string().max(200, "Title cannot have more than 200 characters"),
  author: Yup.string().max(
    200,
    "Author name cannot have more than 200 characters"
  ),
  file: Yup.mixed()
    .required("This field is required")
    .test("required", "This field is required", file => !!file),
});
type ArtifactsFormType = {
  title: string;
  description: string;
  file: string | File[];
  author?: string;
};

const initialValue = {
  title: "",
  description: "",
  file: "",
  author: "",
};
export const Artifacts = ({
  title,
  artifactsType,
}: {
  title: string;
  artifactsType: string;
}) => {
  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });
  const [updateId, setUpdateId] = useState("");
  const location = useLocation();
  const [searchValue, setSearchValue] = useState("");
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

  const [_, setFile] = useState([]);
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
  const { data: artifacts, isLoading: isDataLoading } = useGetArtifacts({
    entityType: type,
    id,
    type: artifactsType,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { data: singeData } = useGetSingleArtifacts({
    id: updateId,
    entityId: id,
    entityType: type,
    type: artifactsType,
  });

  const initData = useInitData();

  const { mutateAsync: updateArtifacts, isLoading: updateLoading } =
    useUpdateSingleArtifacts();
  const { mutateAsync: addArtifacts, isLoading: addLoading } = useAddArtifacts({
    entity_id: id,
    entity_type: type,
    type: artifactsType,
  });
  const { mutateAsync: deleteArtifacts, isLoading: deleteLoading } =
    useDeleteArtifacts();
  const onAddArtifacts = async (data: ArtifactsFormType) => {
    try {
      await addArtifacts({
        ...data,
        file: data.file[0],
        is_active: true,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };
  const onUpdateArtifacts = async (data: ArtifactsFormType) => {
    try {
      const { file, ...rest } = data;
      await updateArtifacts({
        id: updateId,
        data: {
          ...rest,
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
  const onDeleteArtifacts = async (updateId: string) => {
    try {
      await deleteArtifacts({
        entityType: type,
        id: updateId,
        entityId: id,
        type: artifactsType,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSwitchChange = async (switchdata: boolean, updateId: string) => {
    await updateArtifacts({
      id: updateId,
      data: {
        is_active: switchdata,
        entity_id: id,
        entity_type: type,
      },
    });
  };

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },

      { Header: "Title", accessor: "title" },
      ...(artifactsType === "book"
        ? [{ Header: "Author", accessor: "author" }]
        : []),
      { Header: "Description", accessor: "description" },
      ...(isPermissionAvailable({
        data: initData?.data?.permissions[lmsPermssions[type]],
        permission: "update",
      })
        ? [
            {
              Header: "Status",
              accessor: "display_status",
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
        title: singeData.title,
        file: singeData?.file as string,
        author: singeData?.author,
      });
    }
  }, [singeData]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? `Edit ${title} Detail` : `Add ${title} Detail`}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(
          updateId ? onUpdateArtifacts : onAddArtifacts
        )}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"title"}
            placeholder={"Enter Title"}
            label={"Title"}
            isRequired
            borderRadius="6px"
            error={errors?.title?.message || ""}
          />
          {artifactsType === "book" && (
            <FormControl
              control={"input"}
              size="md"
              register={register}
              name={"author"}
              placeholder={"Enter Author"}
              label={"Author"}
              isRequired
              borderRadius="6px"
              error={errors?.author?.message || ""}
            />
          )}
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
          setImage={setFile}
          hasCropper={false}
          isFile={true}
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
        submitHandler={() => onDeleteArtifacts(updateId)}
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
        code={artifactsType}
        id={id}
        type={type === "course" ? "lmscourse" : type}
        heading={title}
      />
      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          {title} lists
        </Text>
        {isPermissionAvailable({
          data: initData?.data?.permissions[lmsPermssions[type]],
          permission: "update",
        }) && (
          <Flex justifyContent={"end"} position={"relative"}>
            <Button
              leftIcon={<PlusIcon />}
              top={4}
              width={"auto"}
              onClick={onModalOpen}
              position={"absolute"}
            >
              Add {title}
            </Button>
          </Flex>
        )}
      </Box>
      <DataTable
        data={artifacts?.results || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        isSearch
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: artifacts?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
      />
    </div>
  );
};

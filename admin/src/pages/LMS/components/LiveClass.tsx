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
import Switch from "@sikaai/components/switch";
import {
  useAddLiveClass,
  useDeleteLiveClass,
  useGetLiveClasses,
  useGetSingleLiveClass,
  useUpdateSingleLiveClass,
} from "@sikaai/service/service-liveClass";
import { sikaai_colors } from "@sikaai/theme/color";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { lmsPermssions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  name: "",
  course_by: "",
  description: "",
};

export const LiveClass = () => {
  const { register, reset, handleSubmit } = useForm({
    defaultValues: initialValue,
  });
  const [searchValue, setSearchValue] = useState("");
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

  const initData = useInitData();

  const { data: liveClasses, isLoading: isDataLoading } = useGetLiveClasses({
    entityType: type,
    id,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { data: singeData } = useGetSingleLiveClass({
    id: updateId,
    entityId: id,
    entityType: type,
  });
  const { mutateAsync: updateLiveClass, isLoading: updateLoading } =
    useUpdateSingleLiveClass();
  const { mutateAsync: addLiveClass, isLoading: addLoading } = useAddLiveClass({
    entity_id: id,
    entity_type: type,
  });
  const { mutateAsync: deleteLiveClass, isLoading: deleteLoading } =
    useDeleteLiveClass();
  const onAddLiveClass = async (data: typeof initialValue) => {
    try {
      await addLiveClass({
        ...data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };
  const onUpdateLiveClass = async (data: typeof initialValue) => {
    try {
      await updateLiveClass({
        id: updateId,
        data: {
          ...data,
          entity_id: id,
          entity_type: type,
        },
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };
  const onDeleteLiveClass = async (data: {
    id: string;
    entityId: string;
    entityType: string;
  }) => {
    try {
      await deleteLiveClass(data);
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
      { Header: "Course by", accessor: "course_by" },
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
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions[lmsPermssions[type]],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "update",
                  data: initData?.data?.permissions[lmsPermssions[type]],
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
        name: singeData.name,
        course_by: singeData?.course_by,
        description: singeData?.description,
      });
    }
  }, [singeData]);

  const handleSwitchChange = async (switchdata: boolean, updateId: string) => {
    await updateLiveClass({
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
        title={updateId ? `Edit Live Class Detail` : `Add Live Class Detail`}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(
          updateId ? onUpdateLiveClass : onAddLiveClass
        )}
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
          />
        </Flex>
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"course_by"}
          placeholder={"Course by"}
          label={"Course by"}
          isRequired
          borderRadius="6px"
        />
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
          onDeleteLiveClass({ id: updateId, entityId: id, entityType: type })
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
        code="live_classes"
        id={id}
        type={type === "course" ? "lmscourse" : type}
        heading="Live Class"
      />
      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Live Classes lists
        </Text>
        {isPermissionAvailable({
          permission: "update",
          data: initData?.data?.permissions[lmsPermssions[type]],
        }) && (
          <Flex justifyContent={"end"} position={"relative"}>
            <Button
              top={4}
              leftIcon={<PlusIcon />}
              width={"auto"}
              onClick={onModalOpen}
              position={"absolute"}
            >
              Add Live Class
            </Button>
          </Flex>
        )}
      </Box>
      <DataTable
        data={liveClasses?.results || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        isSearch
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: liveClasses?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
      />
    </div>
  );
};

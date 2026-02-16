import {
  Box,
  Button,
  Flex,
  HStack,
  Stack,
  Tab,
  TabList,
  Tabs,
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
import { AudioVideoType, lmsPermssions } from "@sikaai/utils/enum/Subject";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
const fileValidationSchema = Yup.object({
  title: Yup.string().max(200, "Title cannot have more than 200 characters"),
  author: Yup.string().max(
    200,
    "Author name cannot have more than 200 characters"
  ),
  file: Yup.mixed()
    .required("This field is required")
    .test("required", "This field is required", file => !!file),
});
const urlValidationSchema = Yup.object({
  title: Yup.string().max(200, "Title cannot have more than 200 characters"),
  author: Yup.string().max(
    200,
    "Author name cannot have more than 200 characters"
  ),
  url: Yup.string()
    .required("This field is required")
    .matches(
      /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/(watch\?v=|embed\/|v\/|.+\?v=)?([a-zA-Z0-9_-]{11})/,
      "Invalid video link"
    ),
});
type ArtifactsFormType = {
  title: string;
  description: string;
  file?: string | File[];
  url?: string;
  author?: string;
};

const initialValue = {
  title: "",
  description: "",
  file: "",
  author: "",
  url: "",
};

export const AudioVideo = () => {
  const [artifactsType, setArtifactsType] = useState<"audio" | "video">(
    "audio"
  );
  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(
      artifactsType === "audio" ? fileValidationSchema : urlValidationSchema
    ),
  });

  const initData = useInitData();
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
  const { data: audioVideo, isLoading: isDataLoading } = useGetArtifacts({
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
    const { file, ...rest } = data;
    try {
      await addArtifacts(
        artifactsType === "audio"
          ? { ...rest, file: file && file[0], is_active: true }
          : { ...rest, url: data.url, is_active: true }
      );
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
        data:
          artifactsType === "audio"
            ? {
                ...rest,
                entity_id: id,
                entity_type: type,
                file:
                  data.file &&
                  (data.file[0] instanceof File ? file && file[0] : undefined),
              }
            : {
                ...rest,
                entity_id: id,
                entity_type: type,
                url: data?.url,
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

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) => `${index + 1}.`,
      },

      { Header: "Title", accessor: "title" },
      { Header: "Tutor", accessor: "author" },
      {
        Header: "Type",
        Cell: () =>
          AudioVideoType[artifactsType as keyof typeof AudioVideoType],
      },
      { Header: "Description", accessor: "description" },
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
        url: singeData?.url,
      });
    }
  }, [singeData]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={
          updateId
            ? `Edit ${
                AudioVideoType[artifactsType as keyof typeof AudioVideoType]
              } Detail`
            : `Add ${
                AudioVideoType[artifactsType as keyof typeof AudioVideoType]
              } Detail`
        }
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
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"author"}
            placeholder={"Enter Tutor"}
            label={"Tutor"}
            isRequired
            borderRadius="6px"
            error={errors?.author?.message || ""}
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
        {artifactsType === "audio" ? (
          <FormControl
            label="file"
            control={"image"}
            formControl={control}
            name={"file"}
            setImage={setFile}
            hasCropper={false}
            isFile={true}
            accept={{
              "audio/mpeg": [".mp3"],
            }}
            imagePreview={singeData?.file}
          />
        ) : (
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"url"}
            placeholder={"Enter Video Link"}
            label={"Video Link"}
            isRequired
            borderRadius="6px"
            error={errors?.url?.message || ""}
          />
        )}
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
        code={"audio_video"}
        id={id}
        type={type === "course" ? "lmscourse" : type}
        heading={"Audio Video"}
      />
      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Audio and Video lists
        </Text>
        <Flex justifyContent={"end"} position={"relative"}>
          <HStack position={"absolute"} top={4} gap={6}>
            <Tabs
              variant="soft-rounded"
              defaultIndex={0}
              onChange={index =>
                index === 0
                  ? setArtifactsType("audio")
                  : setArtifactsType("video")
              }
            >
              <TabList
                borderRadius={"full"}
                as={Flex}
                justifyContent={"end"}
                backgroundColor={"gray.100"}
              >
                <Tab
                  _selected={{
                    bg: sikaai_colors.primary_500,
                    color: "white",
                  }}
                >
                  {AudioVideoType.audio}
                </Tab>
                <Tab
                  _selected={{
                    bg: sikaai_colors.primary_500,
                    color: "white",
                  }}
                >
                  {AudioVideoType.video}
                </Tab>
              </TabList>
            </Tabs>
            {isPermissionAvailable({
              data: initData?.data?.permissions[lmsPermssions[type]],
              permission: "update",
            }) && (
              <Button
                leftIcon={<PlusIcon />}
                width={"auto"}
                onClick={onModalOpen}
              >
                Add{" "}
                {AudioVideoType[artifactsType as keyof typeof AudioVideoType]}
              </Button>
            )}
          </HStack>
        </Flex>
      </Box>
      <DataTable
        data={audioVideo?.results || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        isSearch
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: audioVideo?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
      />
    </div>
  );
};

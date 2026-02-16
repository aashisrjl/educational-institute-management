import {
  Box,
  Button,
  Flex,
  Image,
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
import { imageBaseURL } from "@sikaai/service/service-axois";
import {
  useAddGallery,
  useDeleteGallery,
  useGetGalleries,
  // useGetGalleries,
  useGetSingleGallery,
  useUpdateSinlgeGallery,
} from "@sikaai/service/service-gallery";
import { sikaai_colors } from "@sikaai/theme/color";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { removeEmpty } from "@sikaai/utils/object";
import { getTypeId } from "@sikaai/utils/string";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";
import * as Yup from "yup";
import { TitleComponent } from "./TitleComponent";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const validationSchema = Yup.object({
  image: Yup.mixed()
    .required("This field is required")
    .test("required", "This field is required", file => !!file),
  title: Yup.string()
    .required("Name is required.")
    .max(20, "Name cannot exceed more than 20 characters"),
  description: Yup.string()
    .required("Image Sub Name is required.")
    .max(25, "Image Sub Name cannot exceed more than 25 characters"),
});

const initialValue = {
  title: "",
  description: "",
  base64_image: "",
  image: "",
};

export const GalleryPage = ({ code }: { code: string }) => {
  const [searchValue, setSearchValue] = useState("");
  const {
    register,
    reset,
    handleSubmit,
    watch,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });
  const [updateId, setUpdateId] = useState("");
  const [acceptedFiles, setAcceptedFiles] = useState<Blob[]>([]);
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

  const { data: tableData, isLoading: isDataLoading } = useGetGalleries({
    id,
    type,
    search: searchValue,
  });
  const { data: singleGallery } = useGetSingleGallery(updateId);
  const { mutateAsync: updateGallery, isLoading: updateLoading } =
    useUpdateSinlgeGallery();
  const { mutateAsync: addGallery, isLoading: addLoading } = useAddGallery({
    id,
    type,
  });
  const { mutateAsync: deleteGallery, isLoading: deleteLoading } =
    useDeleteGallery();

  const onAddGallery = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        ...data,
        base64_image:
          acceptedFiles?.[0] instanceof File
            ? await convertToBase64(acceptedFiles?.[0] as File)
            : "",
      }) as typeof initialValue;
      await addGallery({ ...refinedData });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateGallery = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        id: updateId,
        data: {
          ...data,
          base64_image: await convertToBase64(acceptedFiles?.[0] as File),
        },
      });
      await updateGallery({
        id: refinedData.id,
        data: refinedData.data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteGallery = async (id: string) => {
    try {
      await deleteGallery(id);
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
        Header: "Image",
        accessor: "image",
        Cell: ({ row }: CellProps<{ image: string }>) => {
          return (
            <Image
              // change width for this
              width={"10"}
              src={`${imageBaseURL}/${row?.original?.image}`}
            />
          );
        },
      },
      {
        Header: "Name",
        accessor: "title",
      },
      {
        Header: "Image Sub Name",
        accessor: "description",
      },
      // {
      //   Header: "Display Order",
      //   accessor: "display_order",
      // },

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
    setAcceptedFiles([]);
  };

  useEffect(() => {
    if (singleGallery) {
      reset({
        image: singleGallery.image,
        description: singleGallery.description,
        title: singleGallery.title,
      });
    }
  }, [singleGallery]);

  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit Gallery" : "Add Gallery"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(updateId ? onUpdateGallery : onAddGallery)}
      >
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"title"}
          placeholder={"Enter Image Name"}
          label={"Name"}
          isRequired
          borderRadius="6px"
          error={errors?.title?.message || ""}
        />

        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"description"}
          placeholder={"Enter Image Sub Name"}
          label={"Image Sub Name"}
          isRequired
          borderRadius="6px"
          error={errors?.description?.message || ""}
        />
        {/* <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"order"}
          placeholder={"Enter Display Order"}
          label={"Display Order"}
          isRequired
          borderRadius="6px"
        /> */}
        <FormControl
          control={"image"}
          formControl={control}
          name={"image"}
          setImage={setAcceptedFiles}
          error={errors?.image?.message || ""}
          imagePreview={watch("image")}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
          hasCropper={true}
          aspectRatio={113 / 100}
        />

        <Text>
          Note: Only images with display order 1 - 6 will be shown in College
          Profile.
        </Text>
      </ModalForm>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteGallery(updateId)}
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

      <TitleComponent code={code} id={id} type={type} heading="Gallery" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Image lists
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
              Add Gallery
            </Button>
          </Flex>
        )}
      </Box>
      <DataTable
        data={tableData || []}
        loading={isDataLoading}
        columns={columns}
        onAction={onModalOpen}
        searchText={searchValue}
        setSearchValue={setSearchValue}
        isSearch
      />
    </div>
  );
};

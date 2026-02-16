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
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { sikaai_colors } from "@sikaai/theme/color";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";

import { yupResolver } from "@hookform/resolvers/yup";
import DataTable from "@sikaai/components/common/table";
import {
  INewsArticleDetail,
  useAddNewsArticle,
  useDeleteNews,
  useGetCollegeNews,
  useGetSingleNewsDetail,
  useUpdateSinlgeNews,
} from "@sikaai/service/serivce-newsarticle";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { formatDate } from "@sikaai/utils/date";
import { getTypeId } from "@sikaai/utils/string";
import { useLocation } from "react-router-dom";
import * as Yup from "yup";
import { removeEmpty } from "@sikaai/utils/object";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

const initialValue = {
  title: "",
  type: "",
  description: "",
  base64_image: "",
  images: "",
};

const validationSchema = Yup.object({
  images: Yup.mixed()
    .required("This field is required")
    .test("required", "This field is required", file => !!file),
  title: Yup.string()
    .required("Name is required.")
    .max(150, "Name cannot exceed more than 150 characters"),
});

export const NewsArticle = ({ code }: { code: string }) => {
  const {
    register,
    reset,
    handleSubmit,
    control,
    watch,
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

  const { data: tableData, isLoading: isDataLoading } = useGetCollegeNews({
    id,
    type,
  });
  const { data: singleNews } = useGetSingleNewsDetail(updateId);
  const { mutateAsync: updateNewsArticle, isLoading: updateLoading } =
    useUpdateSinlgeNews();
  const { mutateAsync: addNews, isLoading: addLoading } = useAddNewsArticle({
    id,
    type,
  });
  const { mutateAsync: deleteNews, isLoading: deleteLoading } = useDeleteNews();

  const onAddNewArticle = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        ...data,
        base64_image:
          acceptedFiles?.[0] instanceof File
            ? await convertToBase64(acceptedFiles?.[0] as File)
            : "",
      }) as INewsArticleDetail;
      await addNews({
        ...refinedData,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateNewArticle = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        id: updateId,
        data: {
          ...data,
          base64_image: await convertToBase64(acceptedFiles?.[0] as File),
        },
      });
      await updateNewsArticle({
        id: refinedData.id,
        data: refinedData.data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteNews = async (id: string) => {
    try {
      await deleteNews(id);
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
        Header: "Published Date",
        Cell: ({ row }: CellProps<{ date: string }>) => {
          const published = row.original?.date;
          return <Text>{formatDate(published)}</Text>;
        },
      },
      {
        Header: "Description",
        Cell: ({ row }: CellProps<{ description: string }>) => {
          const description = row.original?.description;
          return <Text noOfLines={2}>{description}</Text>;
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
    setAcceptedFiles([]);
  };

  useEffect(() => {
    if (singleNews) {
      reset({
        images: singleNews.images,
        type: singleNews.type,
        description: singleNews.description,
        title: singleNews.title,
      });
    }
  }, [singleNews]);
  return (
    <div>
      <ModalForm
        isModalOpen={isModalOpen}
        title={updateId ? "Edit News & Articles" : "Add News & Articles"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={updateId ? "Update" : "Add"}
        isLoading={updateLoading || addLoading}
        submitHandler={handleSubmit(
          updateId ? onUpdateNewArticle : onAddNewArticle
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
            error={errors.title?.message || ""}
          />

          <FormControl
            control={"select"}
            options={[
              { label: "News", value: "news" },
              { label: "Article", value: "article" },
            ]}
            size={"md"}
            name={"type"}
            label={"Type"}
            placeholder={"Pick Type"}
            register={register}
            selectControl={control}
            isRequired
          />
        </Flex>

        <FormControl
          control={"textArea"}
          size="md"
          register={register}
          name={"description"}
          placeholder={"Enter Description"}
          label={"Description"}
          isRequired
          borderRadius="6px"
          error={errors.description?.message || ""}
        />
        <FormControl
          control={"image"}
          formControl={control}
          name={"images"}
          setImage={setAcceptedFiles}
          error={errors?.images?.message || ""}
          imagePreview={watch("images")}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
          hasCropper={true}
          aspectRatio={20 / 9}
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
        submitHandler={() => onDeleteNews(updateId)}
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
        code={code}
        id={id}
        type={type}
        heading="News & Articles"
      />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          News & Article list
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
              Add News or Articles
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

import {
  Box,
  Button,
  Flex,
  Spinner,
  Stack,
  Switch,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { yupResolver } from "@hookform/resolvers/yup";
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { useInitData } from "@sikaai/context/index";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  IAddUniveristyList,
  useAddUniversityList,
  useDeleteUniversity,
  useGetAllUniversityList,
  useGetSingleUniversity,
  useUpdateSingleUniversity,
} from "@sikaai/service/service-university";
import { sikaai_colors } from "@sikaai/theme/color";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { generateYearRange } from "@sikaai/utils/date";
import { formatDateOptions } from "@sikaai/utils/FormatOptions";
import { removeEmpty } from "@sikaai/utils/object";
import { format } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { CellProps } from "react-table";
import * as Yup from "yup";

const initialValue = {
  name: "",
  code: "",
  is_featured: false,
  university_detail: {
    estd_date: {
      label: "",
      value: "",
    },
    logo: "",
    base64_logo: "",
    base64_cover_image: "",
    cover_image: "",
  },
};

const validationSchema = Yup.object({
  university_detail: Yup.object().shape({
    logo: Yup.mixed()
      .required("This field is required")
      .test("required", "This field is required", file => !!file),
    cover_image: Yup.mixed()
      .required("This field is required")
      .test("required", "This field is required", file => !!file),
  }),
});

const yearOptions = formatDateOptions({ data: generateYearRange() });

const UniversityPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const [logoImage, setLogoImage] = useState<Blob[]>([]);
  const [coverImage, setCoverImage] = useState<Blob[]>([]);

  const {
    reset,
    handleSubmit,
    register,
    watch,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });

  const initData = useInitData();

  const [isEdit, setEdit] = useState(false);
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

  // React queries
  const { data: tableData, isFetching: tableDataFetching } =
    useGetAllUniversityList({
      enabled: true,
      search: searchValue,
    });
  const addUniversity = useAddUniversityList();

  const { mutateAsync: deleteUniversity, isLoading: isDeleteLoading } =
    useDeleteUniversity();
  const { data: singleUniversity } = useGetSingleUniversity(updateId);
  const { mutateAsync: updateUniversity, isLoading: updateLoading } =
    useUpdateSingleUniversity();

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
        Header: "Established Date",
        accessor: "university_detail.estd_date",
      },
      {
        Header: "Code",
        accessor: "code",
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ slug: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.slug);
            setEdit(true);
            onModalOpen();
          };
          const onDelete = () => {
            setUpdateId(row.original?.slug);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions["universityMaster"],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions["universityMaster"],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching]
  );

  const onAddUniversity = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        ...data,
        university_detail: {
          ...data.university_detail,
          estd_date: data.university_detail.estd_date.value,
          base64_logo:
            logoImage?.[0] instanceof File
              ? await convertToBase64(logoImage?.[0] as File)
              : "",
          base64_cover_image:
            coverImage?.[0] instanceof File
              ? await convertToBase64(coverImage?.[0] as File)
              : "",
        },
      }) as IAddUniveristyList;
      await addUniversity.mutateAsync({ ...refinedData });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateUniversity = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        id: updateId,
        data: {
          ...data,
          university_detail: {
            ...data.university_detail,
            estd_date: `${format(
              data.university_detail.estd_date.value,
              "yyyy"
            )}-01-01`,
            base64_logo: await convertToBase64(logoImage?.[0] as File),
            base64_cover_image: await convertToBase64(coverImage?.[0] as File),
          },
        },
      });
      await updateUniversity({
        id: refinedData.id,
        data: refinedData.data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteUniversity = async (id: string) => {
    try {
      await deleteUniversity(id);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (singleUniversity) {
      reset({
        code: singleUniversity.code,
        name: singleUniversity.name,
        is_featured: singleUniversity.is_featured,
        university_detail: {
          estd_date: {
            value: singleUniversity.university_detail?.estd_date,
            label: singleUniversity.university_detail?.estd_date,
          },
          logo: singleUniversity.university_detail?.logo,
          cover_image: singleUniversity.university_detail?.cover_image,
        },
      });
    }
  }, [updateId, isEdit, singleUniversity]);

  const onCloseHandler = () => {
    reset(initialValue);
    setUpdateId("");
    setEdit(false);
    onModalClose();
    onDeleteClose();
    setLogoImage([]);
    setCoverImage([]);
  };

  tableDataFetching && <Spinner />;

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={isEdit ? "Edit University" : "Add University"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addUniversity.isLoading}
        submitHandler={handleSubmit(
          isEdit ? onUpdateUniversity : onAddUniversity
        )}
      >
        <FormControl
          control={"image"}
          formControl={control}
          label="Logo"
          name={"university_detail.logo"}
          setImage={setLogoImage}
          error={errors.university_detail?.logo?.message || ""}
          imagePreview={watch("university_detail.logo")}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
          hasCropper={true}
          aspectRatio={1}
        />
        <FormControl
          control={"input"}
          size="md"
          register={register}
          name={"name"}
          placeholder={"Enter University Name"}
          label={"University Name"}
          isRequired
          borderRadius="6px"
        />
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"code"}
            placeholder={"Enter University Code"}
            label={"University Code"}
            isRequired
            borderRadius="6px"
          />
          <FormControl
            control={"multiSelect"}
            label={"Established Date (A.D.)"}
            name={"university_detail.estd_date"}
            placeholder={""}
            register={register}
            variant={"outline"}
            style={{
              minHeight: "35px",
              borderRadius: "9px",
            }}
            isRequired
            width="100%"
            options={yearOptions}
            size={"md"}
            selectControl={control}
            isMulti={false}
          />
        </Flex>
        <FormControl
          control={"image"}
          label="Cover Image"
          formControl={control}
          name={"university_detail.cover_image"}
          setImage={setCoverImage}
          error={errors.university_detail?.cover_image?.message || ""}
          imagePreview={watch("university_detail.cover_image")}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
          hasCropper={true}
          aspectRatio={48 / 11}
        />

        <Controller
          control={control}
          name="is_featured"
          render={({ field: { onChange, onBlur, value } }) => (
            <Flex gap={3} alignItems={"center"}>
              <Text
                fontSize={"lg"}
                fontWeight={"semibold"}
                color={sikaai_colors.primary_500}
              >
                Is Featured?
              </Text>
              <Switch
                colorScheme={"orange"}
                onChange={e => onChange(e.target.checked)}
                onBlur={onBlur}
                isChecked={value}
              />
            </Flex>
          )}
        ></Controller>
      </ModalForm>

      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={isDeleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteUniversity(updateId)}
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
          name: "Master Data",
          route: "",
        }}
        items={[
          {
            name: "University Data",
            route: `${NAVIGATION_ROUTES.UNIVERSITY_LIST}`,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "write",
          data: initData?.data?.permissions["universityMaster"],
        }) && (
          <Flex mt={5} justifyContent={"end"}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add University
            </Button>
          </Flex>
        )}

        <DataTable
          data={tableData || []}
          loading={tableDataFetching}
          columns={columns}
          onAction={onModalOpen}
          searchText={searchValue}
          setSearchValue={setSearchValue}
          isSearch
        />
      </Box>
    </>
  );
};

export default UniversityPage;

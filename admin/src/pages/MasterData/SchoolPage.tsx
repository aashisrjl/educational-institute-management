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
import { PlusIcon, WarningYellow } from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { sikaai_colors } from "@sikaai/theme/color";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { CellProps } from "react-table";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  IAddSchool,
  useDeleteSchool,
  useGetSchoolList,
  useGetSingleSchool,
  usePostSchoolList,
  useUpdateSingleSchool,
} from "@sikaai/service/service-school";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { generateYearRange } from "@sikaai/utils/date";
import { removeEmpty } from "@sikaai/utils/object";
import * as Yup from "yup";
import { formatDateOptions } from "@sikaai/utils/FormatOptions";
import { format } from "date-fns";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";

const validationSchema = Yup.object({
  school_detail: Yup.object().shape({
    logo: Yup.mixed()
      .required("This field is required")
      .test("required", "This field is required", file => !!file),
    cover_image: Yup.mixed()
      .required("This field is required")
      .test("required", "This field is required", file => !!file),
  }),
});

const initialValue = {
  name: "",
  address: "",
  description: "",
  is_featured: false,
  school_detail: {
    estd_date: {
      label: "",
      value: "",
    },
    contact_no: "",
    logo: "",
    base64_logo: "",
    base64_cover_image: "",
    cover_image: "",
  },
};

const yearOptions = formatDateOptions({ data: generateYearRange() });

const SchoolPage = () => {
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
  const { data: tableData, isFetching: tableDataFetching } = useGetSchoolList({
    enabled: true,
    search: searchValue,
  });
  const addSchool = usePostSchoolList();

  const { mutateAsync: deleteSchool, isLoading: deleteLoading } =
    useDeleteSchool();
  const { data: singleSchool } = useGetSingleSchool({ id: updateId });
  const { mutateAsync: updateSchool, isLoading: updateLoading } =
    useUpdateSingleSchool();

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
        Header: "Address",
        accessor: "address",
      },
      {
        Header: "Contact Number",
        accessor: "school_detail.contact_no",
      },

      {
        Header: "Established Date",
        accessor: "school_detail.estd_date",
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
        }: CellProps<{ slug: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.slug);
            setEdit(true);
            onModalOpen();
          };
          const onDelete = () => {
            setUpdateId(row?.original?.slug);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
                onEdit={tableActionPermission({
                  ActionFunction: onEdit,
                  permission: "update",
                  data: initData?.data?.permissions["schoolMaster"],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions["schoolMaster"],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching]
  );

  const onAddSchool = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        ...data,
        school_detail: {
          ...data.school_detail,
          estd_date: data.school_detail.estd_date.value,
          base64_logo:
            logoImage?.[0] instanceof File
              ? await convertToBase64(logoImage?.[0] as File)
              : "",
          base64_cover_image:
            coverImage?.[0] instanceof File
              ? await convertToBase64(coverImage?.[0] as File)
              : "",
        },
      }) as IAddSchool;
      await addSchool.mutateAsync({ ...refinedData });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateSchool = async (data: typeof initialValue) => {
    const refinedData = removeEmpty({
      id: updateId,
      data: {
        ...data,
        school_detail: {
          ...data?.school_detail,
          estd_date: `${format(
            data.school_detail.estd_date.value,
            "yyyy"
          )}-01-01`,
          base64_logo: await convertToBase64(logoImage?.[0] as File),
          base64_cover_image: await convertToBase64(coverImage?.[0] as File),
        },
      },
    });

    try {
      await updateSchool({
        id: refinedData.id,
        data: refinedData.data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteSchool = async (id: string) => {
    try {
      await deleteSchool(id);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (singleSchool) {
      reset({
        name: singleSchool.name,
        description: singleSchool.description,
        is_featured: singleSchool.is_featured,
        school_detail: {
          contact_no: singleSchool.school_detail?.contact_no,
          estd_date: {
            label: singleSchool.school_detail?.estd_date,
            value: singleSchool.school_detail?.estd_date,
          },
          logo: singleSchool.school_detail?.logo,
          cover_image: singleSchool.school_detail?.cover_image,
        },
        address: singleSchool.address,
      });
    }
  }, [updateId, isEdit, singleSchool]);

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
        isModalOpen={deleteOpen}
        closeModal={onDeleteClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteSchool(updateId)}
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
      <ModalForm
        isModalOpen={isModalOpen}
        title={isEdit ? "Edit School" : "Add School"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addSchool.isLoading}
        submitHandler={handleSubmit(isEdit ? onUpdateSchool : onAddSchool)}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter School Name"}
            label={"School Name"}
            isRequired
            borderRadius="6px"
          />
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"address"}
            placeholder={"Enter School Address"}
            label={"School Address"}
            isRequired
            borderRadius="6px"
          />
        </Flex>
        <Flex gap={3}>
          <FormControl
            control={"multiSelect"}
            label={"Established Date (A.D.)"}
            name={"school_detail.estd_date"}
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

          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"school_detail.contact_no"}
            placeholder={"Enter Contact Number"}
            label={"Contact Number"}
            isRequired
            borderRadius="6px"
            type="number"
            min={0}
            onWheel={(e: React.WheelEvent<HTMLInputElement>) =>
              e.target instanceof HTMLElement && e.target.blur()
            }
          />
        </Flex>
        <FormControl
          control={"image"}
          formControl={control}
          label="Logo"
          name={"school_detail.logo"}
          setImage={setLogoImage}
          error={errors.school_detail?.logo?.message || ""}
          imagePreview={watch("school_detail.logo")}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
          hasCropper={true}
          aspectRatio={1}
        />
        <FormControl
          control={"textArea"}
          size="sm"
          register={register}
          name={"description"}
          placeholder={"Enter School Description"}
          label={"Description"}
          isRequired
          borderRadius="6px"
        />
        <FormControl
          control={"image"}
          label="Cover Image"
          formControl={control}
          name={"school_detail.cover_image"}
          setImage={setCoverImage}
          error={errors.school_detail?.cover_image?.message || ""}
          imagePreview={watch("school_detail.cover_image")}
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
      <BreadCrumb
        title={{
          name: "Master Data",
          route: "",
        }}
        items={[
          {
            name: "School Data",
            route: `${NAVIGATION_ROUTES.SCHOOL_LIST}`,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "write",
          data: initData?.data?.permissions["schoolMaster"],
        }) && (
          <Flex mt={5} justifyContent={"end"}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add School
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

export default SchoolPage;

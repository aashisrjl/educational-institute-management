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
  IAddCollegeList,
  useDeleteCollege,
  useGetCollegeList,
  useGetSingleCollege,
  usePostCollegeList,
  useUpdateSingleCollege,
} from "@sikaai/service/service-college";
import { useGetAllUniversityList } from "@sikaai/service/service-university";
import { sikaai_colors } from "@sikaai/theme/color";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { generateYearRange } from "@sikaai/utils/date";
import { getDescription } from "@sikaai/utils/DescriptionText";
import {
  formatDateOptions,
  formatSelectOptions,
} from "@sikaai/utils/FormatOptions";
import { removeEmpty } from "@sikaai/utils/object";
import { format } from "date-fns";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { CellProps } from "react-table";
import * as Yup from "yup";

const validationSchema = Yup.object({
  college_detail: Yup.object().shape({
    logo: Yup.mixed()
      .required("This field is required")
      .test("required", "This field is required", file => !!file),
    cover_image: Yup.mixed()
      .required("This field is required")
      .test("required", "This field is required", file => !!file),
  }),
  university: Yup.array()
    .min(1, "Please select one university.")
    .required("This field is required."),
});

const initialValue = {
  name: "",
  address: "",
  university: [],
  description: "",
  is_featured: false,
  college_detail: {
    estd_date: {
      label: "",
      value: "",
    },
    contact_no: "",
    about_us: "",
    logo: "",
    base64_logo: "",
    cover_image: "",
    base64_cover_image: "",
  },
};

const yearOptions = formatDateOptions({ data: generateYearRange() });

const CollegePage = () => {
  const [searchValue, setSearchValue] = useState("");
  const [logoImage, setLogoImage] = useState<Blob[]>([]);
  const [coverImage, setCoverImage] = useState<Blob[]>([]);

  const {
    reset,
    handleSubmit,
    register,
    control,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: initialValue,
    resolver: yupResolver(validationSchema),
  });

  const [isEdit, setEdit] = useState(false);
  const [updateId, setUpdateId] = useState("");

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

  // React queries
  const { data: tableData, isFetching: tableDataFetching } = useGetCollegeList({
    enabled: true,
    search: searchValue,
  });
  const { data: uniList, isLoading: isUniversityListLoading } =
    useGetAllUniversityList({
      enabled: isModalOpen,
      search: searchValue,
    });
  const addCollege = usePostCollegeList();

  const { mutateAsync: deleteCollege, isLoading: deleteLoading } =
    useDeleteCollege();
  const { data: singleCollege } = useGetSingleCollege({ id: updateId });
  const { mutateAsync: updateCollege, isLoading: updateLoading } =
    useUpdateSingleCollege();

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
        Header: "University",
        Cell: ({ row }: CellProps<{ universities: { name: string }[] }>) => {
          return (
            <>
              {row?.original?.universities.map(e => (
                <Text key={e.name}>{e.name}</Text>
              ))}
            </>
          );
        },
      },
      {
        Header: "Established Date",
        accessor: "college_detail.estd_date",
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
        }: CellProps<{
          id: string;
          service_type: string;
          name: string;
          slug: string;
        }>) => {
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
                  data: initData?.data?.permissions["collegeMaster"],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions["collegeMaster"],
                })}
              />
            </Stack>
          );
        },
      },
    ],
    [tableDataFetching]
  );

  const uniOptions = formatSelectOptions({
    data: uniList,
    labelKeys: ["name"],
    valueKey: "id",
  });

  const onAddCollege = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        ...data,

        university: data?.university.map(({ value }) => +value),
        college_detail: {
          ...data.college_detail,
          estd_date: data.college_detail.estd_date.value,
          base64_logo:
            logoImage?.[0] instanceof File
              ? await convertToBase64(logoImage?.[0] as File)
              : "",
          base64_cover_image:
            coverImage?.[0] instanceof File
              ? await convertToBase64(coverImage?.[0] as File)
              : "",
        },
      }) as IAddCollegeList;

      await addCollege.mutateAsync({ ...refinedData });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateCollege = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        id: updateId,
        data: {
          ...data,
          university: data?.university.map(({ value }) => +value),
          college_detail: {
            ...data.college_detail,
            estd_date: `${format(
              data.college_detail.estd_date.value,
              "yyyy"
            )}-01-01`,
            base64_logo: await convertToBase64(logoImage?.[0] as File),
            base64_cover_image: await convertToBase64(coverImage?.[0] as File),
          },
        },
      });

      await updateCollege({ id: refinedData.id, data: refinedData.data });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteCollege = async (id: string) => {
    try {
      await deleteCollege(id);
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (singleCollege) {
      const uniVal = singleCollege.universities.map(e => +e.id);
      reset({
        name: singleCollege.name,
        description: singleCollege.description,
        university: uniOptions.filter((item: any) =>
          uniVal.includes(item.value)
        ),
        is_featured: singleCollege.is_featured,
        college_detail: {
          contact_no: singleCollege.college_detail?.contact_no,
          estd_date: {
            value: `${singleCollege.college_detail?.estd_date}-01-01`,
            label: singleCollege.college_detail?.estd_date,
          },
          about_us: singleCollege.college_detail?.about_us,
          logo: singleCollege.college_detail?.logo,
          cover_image: singleCollege.college_detail?.cover_image,
        },
        address: singleCollege.address,
      });
    }
  }, [updateId, isEdit, singleCollege, isUniversityListLoading]);

  const onCloseHandler = () => {
    reset(initialValue);
    setUpdateId("");
    setEdit(false);
    onModalClose();
    onDeleteClose();
    setCoverImage([]);
    setLogoImage([]);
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
        submitHandler={() => onDeleteCollege(updateId)}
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
        title={isEdit ? "Edit College" : "Add College"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addCollege.isLoading}
        submitHandler={handleSubmit(isEdit ? onUpdateCollege : onAddCollege)}
      >
        <FormControl
          label="Logo"
          control={"image"}
          formControl={control}
          name={"college_detail.logo"}
          setImage={setLogoImage}
          error={errors.college_detail?.logo?.message || ""}
          imagePreview={watch("college_detail.logo")}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
          hasCropper={true}
          aspectRatio={1}
        />
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter College Name"}
            label={"College Name"}
            isRequired
            borderRadius="6px"
          />
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"address"}
            placeholder={"Enter College Address"}
            label={"College Address"}
            isRequired
            borderRadius="6px"
          />
        </Flex>

        {!isUniversityListLoading && (
          <FormControl
            control={"multiSelect"}
            options={uniOptions}
            size={"md"}
            name={"university"}
            label={"University"}
            placeholder={"University"}
            register={register}
            selectControl={control}
            multiValue={[1]}
            isRequired
            error={errors.university?.message || ""}
          />
        )}
        <Flex gap={3}>
          <FormControl
            control={"multiSelect"}
            label={"Established Date (A.D.)"}
            name={"college_detail.estd_date"}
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
            name={"college_detail.contact_no"}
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
          control={"textArea"}
          size="sm"
          register={register}
          name={"description"}
          placeholder={"Enter College Description"}
          label={"Description"}
          isRequired
          borderRadius="6px"
        />

        <FormControl
          control={"textArea"}
          size="sm"
          register={register}
          name={"college_detail.about_us"}
          placeholder={"Enter About College"}
          label={"About Us"}
          isRequired
          borderRadius="6px"
        />
        <FormControl
          label="Cover Image"
          control={"image"}
          formControl={control}
          name={"college_detail.cover_image"}
          setImage={setCoverImage}
          error={errors.college_detail?.cover_image?.message || ""}
          imagePreview={watch("college_detail.cover_image")}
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
            name: "College Data",
            route: `${NAVIGATION_ROUTES.COLLEGE_LIST}`,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "write",
          data: initData?.data?.permissions["collegeMaster"],
        }) && (
          <Flex mt={5} justifyContent={"end"}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add College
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

export default CollegePage;

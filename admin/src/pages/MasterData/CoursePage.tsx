import {
  Box,
  Button,
  Flex,
  Spinner,
  Stack,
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
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useGetAllUniversityList,
  useGetEdcationLevel,
} from "@sikaai/service/service-university";
import {
  useDeleteCourse,
  useGetCourseList,
  useGetSingeCourse,
  usePostCourseList,
  useUpdateSingleCourse,
} from "@sikaai/service/sikaai-course";
import { sikaai_colors } from "@sikaai/theme/color";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";
import { getDescription } from "@sikaai/utils/DescriptionText";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { CellProps } from "react-table";
import * as Yup from "yup";
import { removeEmpty } from "@sikaai/utils/object";
import { useInitData } from "@sikaai/context/index";
import {
  isPermissionAvailable,
  tableActionPermission,
} from "@sikaai/utils/constant";

const initialValue = {
  name: "",
  code: "",
  university: 0,
  description: "",
  cover_image: "",
  base64_cover_image: "",
  course_level: "",
};

const validationSchema = Yup.object({
  cover_image: Yup.mixed()
    .required("This field is required")
    .test("required", "This field is required", file => !!file),
});

const CoursePage = () => {
  const [searchValue, setSearchValue] = useState("");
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
  const { data: tableData, isFetching: tableDataFetching } = useGetCourseList({
    enabled: true,
    search: searchValue,
  });
  const { data: uniList } = useGetAllUniversityList({
    enabled: isModalOpen,
    search: searchValue,
  });
  const addCourse = usePostCourseList();
  const { data: eduList } = useGetEdcationLevel();

  const { mutateAsync: deleteCourse, isLoading: isDeleteLoading } =
    useDeleteCourse();
  const { data: singleCourse } = useGetSingeCourse(updateId);
  const { mutateAsync: updateCourse, isLoading: updateLoading } =
    useUpdateSingleCourse();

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
        Header: "Code",
        accessor: "code",
      },
      {
        Header: "University",
        accessor: "university_name",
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
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onEdit = () => {
            setUpdateId(row.original?.id);
            setEdit(true);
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
                  data: initData?.data?.permissions["courseMaster"],
                })}
                onDelete={tableActionPermission({
                  ActionFunction: onDelete,
                  permission: "delete",
                  data: initData?.data?.permissions["courseMaster"],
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

  const eduOptions = formatSelectOptions({
    data: eduList,
    labelKeys: ["name"],
    valueKey: "id",
  });

  const onAddCourse = async (data: typeof initialValue) => {
    try {
      await addCourse.mutateAsync({
        ...data,

        base64_cover_image:
          coverImage?.[0] instanceof File
            ? await convertToBase64(coverImage?.[0] as File)
            : "",
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };

  const onUpdateCourse = async (data: typeof initialValue) => {
    try {
      const refinedData = removeEmpty({
        id: updateId,
        data: {
          ...data,
          base64_cover_image: await convertToBase64(coverImage?.[0] as File),
        },
      });
      await updateCourse({
        id: refinedData.id,
        data: refinedData.data,
      });
      onCloseHandler();
    } catch (error) {
      console.error(error);
    }
  };
  const onDeleteCourse = async (id: string) => {
    try {
      await deleteCourse(id);
      onCloseHandler();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (singleCourse) {
      reset({
        code: singleCourse.code,
        name: singleCourse.name,
        description: singleCourse.description,
        university: singleCourse.university,
        cover_image: singleCourse.cover_image,
        course_level: singleCourse.course_level,
      });
    }
  }, [updateId, isEdit, singleCourse]);

  const onCloseHandler = () => {
    reset(initialValue);
    setUpdateId("");
    setEdit(false);
    onModalClose();
    onDeleteClose();
    setCoverImage([]);
  };

  tableDataFetching && <Spinner />;

  return (
    <>
      <ModalForm
        isModalOpen={isModalOpen}
        title={isEdit ? "Edit Course" : "Add Course"}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={isEdit ? "Update" : "Add"}
        isLoading={updateLoading || addCourse.isLoading}
        submitHandler={handleSubmit(isEdit ? onUpdateCourse : onAddCourse)}
      >
        <Flex gap={3}>
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"name"}
            placeholder={"Enter Course Name"}
            label={"Course Name"}
            isRequired
            borderRadius="6px"
          />
          <FormControl
            control={"input"}
            size="md"
            register={register}
            name={"code"}
            placeholder={"Enter Course Code"}
            label={"Course Code"}
            isRequired
            borderRadius="6px"
          />
        </Flex>
        <Flex gap={3}>
          <FormControl
            control={"select"}
            options={uniOptions ?? []}
            size={"md"}
            name={"university"}
            label={"University"}
            placeholder={"University"}
            register={register}
            selectControl={control}
            isRequired
          />

          <FormControl
            control={"select"}
            options={eduOptions ?? []}
            size={"md"}
            name={"course_level"}
            label={"Course Level"}
            placeholder={"Course Level"}
            register={register}
            selectControl={control}
            isRequired
          />
        </Flex>

        <FormControl
          control={"textArea"}
          size="sm"
          register={register}
          name={"description"}
          placeholder={"Enter Course Description"}
          label={"Description"}
          isRequired
          borderRadius="6px"
        />
        <FormControl
          control={"image"}
          label="Cover Image"
          formControl={control}
          name={"cover_image"}
          setImage={setCoverImage}
          error={errors.cover_image?.message || ""}
          imagePreview={watch("cover_image")}
          accept={{
            "image/png": [".png", ".jpeg", ".jpg"],
          }}
          hasCropper={true}
          aspectRatio={48 / 11}
        />
      </ModalForm>

      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={isDeleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteCourse(updateId)}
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
            name: "Course Data",
            route: `${NAVIGATION_ROUTES.COURSE_LIST}`,
          },
        ]}
      />
      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        {isPermissionAvailable({
          permission: "write",
          data: initData?.data?.permissions["courseMaster"],
        }) && (
          <Flex mt={5} justifyContent={"end"}>
            <Button
              width={"auto"}
              leftIcon={<PlusIcon />}
              onClick={onModalOpen}
            >
              Add Courses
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

export default CoursePage;

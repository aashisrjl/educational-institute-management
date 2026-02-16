import { Image, Stack, Text, useDisclosure } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import DropzoneComponent from "@sikaai/components/form/DropzoneComponent";
import FormControl from "@sikaai/components/form/FormControl";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  useCreateAdvertisement,
  useDeleteAdvertisement,
  useGetAdPlacementPages,
  useGetAdvertisement,
  useUpdateAdvertisement,
} from "@sikaai/service/sikaai-advertisement";
import { formatSelectOptions } from "@sikaai/utils/FormatOptions";
import httpStatus from "http-status";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { CellProps } from "react-table";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import Switch from "@sikaai/components/switch";
import { convertToBase64 } from "@sikaai/utils/ConvertToBase64";

interface IAdsFormData {
  name: string;
  ad_type: string;
  link: string;

  display_status: boolean;
  page: { label: string; value: string }[];
}

const defaultValues: IAdsFormData = {
  // id: 0,
  name: "",
  ad_type: "",
  link: "",
  display_status: false,
  page: [],
};

const validationSchema = Yup.object({
  link: Yup.string().required("This field is required."),
  page: Yup.array()
    .min(1, "Please select one field.")
    .required("This field is required."),
});

const AdvanceAd = () => {
  const [errorMessage, setErrorMessage] = useState("");

  const [pageParams, setPageParams] = useState({
    search: "",
    page: 1,
    limit: 10,
  });

  const pageChange = (page: number) => {
    setPageParams({ ...pageParams, page });
  };
  const pageSizeChange = (limit: number) => {
    setPageParams({ ...pageParams, limit, page: 1 });
  };

  //react query start
  const { data: advertisementData, isFetching } = useGetAdvertisement({
    search: pageParams.search,
    type: "advance",
    page_size: pageParams.limit,
    page: pageParams.page,
  });
  const { data: adPlacement = [] } = useGetAdPlacementPages();
  const { mutateAsync: createAdvertisement, isLoading: isCreating } =
    useCreateAdvertisement();
  const { mutateAsync: deleteAdvertisement, isLoading: isDeleting } =
    useDeleteAdvertisement();
  const { mutateAsync: updateAds, isLoading: isUpdating } =
    useUpdateAdvertisement();

  //react query end
  // formatSelectOPtions
  const advertisementPlacementOptions = formatSelectOptions({
    data: adPlacement,
    labelKeys: ["name"],
    valueKey: "id",
  });
  // formatSelectOPtions end
  const [delId, setDelId] = useState("");
  const [updateId, setUpdateId] = useState("");
  const [previewBanner, setPreviewBanner] = useState("");
  const [isUpdate, setIsUpdate] = useState(false);
  const [acceptedFiles, setAcceptedFiles] = useState<Blob[]>([]);
  const {
    isOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: isDelModalOpen,
    onOpen: onDelModalOpen,
    onClose: onDelModalClose,
  } = useDisclosure();
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
    trigger,
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema),
  });

  const { handleSubmit: deleteHandleSubmit } = useForm();

  const columns = [
    {
      Header: "S.N.",
      accessor: (_: any, index: number) =>
        `${(pageParams.page - 1) * pageParams.limit + (index + 1)}.`,
    },
    {
      Header: "Advertisement Banner",
      Cell: ({ row }: CellProps<{ banner: string }>) => {
        const source = row.original?.banner;
        return <Image src={source} height={"50px"} width={"100px"} />;
      },
    },
    {
      Header: "Advertisement Link",
      accessor: "ad_link",
    },
    {
      Header: "Status",
      accessor: "display_status",
      Cell: ({ row }: CellProps<{ id: string; display_status: boolean }>) => {
        const switchChecked = row.original?.display_status;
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
    {
      Header: "Upload Date",
      accessor: "created_at",
      Cell: ({ row }: CellProps<{ created_at: string }>) => {
        const newDate = row.original?.created_at.substring(0, 10);
        return <Text>{newDate}</Text>;
      },
    },
    {
      Header: "Action",
      Cell: ({ row }: CellProps<{ id: string }>) => {
        const onEdit = () => {
          setUpdateId(row.original?.id);
          setIsUpdate(true);
          onModalOpen();
        };
        const onDelete = () => {
          onDelModalOpen();
          setDelId(row.original?.id);
        };

        return (
          <Stack alignItems={"flex-start"}>
            <TableActions onEdit={onEdit} onDelete={onDelete} />
          </Stack>
        );
      },
    },
  ];

  const handleSwitchChange = async (switchdata: boolean, updatedId: string) => {
    const filterData = advertisementData?.results.find(
      item => item.id === +updatedId
    );

    if (filterData) {
      const { banner, ...rest } = filterData;
      console.error("banner", banner);
      await updateAds({
        ...rest,
        id: String(filterData.id),
        display_status: switchdata,
      });
    }
  };

  useEffect(() => {
    const editData = advertisementData?.results?.find(
      item => item.id == +updateId
    );
    reset({
      ...editData,
      link: editData?.ad_link,
      page: advertisementPlacementOptions.filter(
        (item: { value: string; label: string }) => {
          return editData?.page.includes(item?.value);
        }
      ),
    });
    setPreviewBanner(editData?.banner || "");
  }, [updateId]);

  const onSubmitHandler = async (advertisementDetails: IAdsFormData) => {
    if (isUpdate && updateId !== null) {
      const response = await updateAds({
        ...advertisementDetails,
        id: updateId,
        ad_type: "3",
        ad_link: advertisementDetails.link,
        banner:
          acceptedFiles?.[0] instanceof File
            ? await convertToBase64(acceptedFiles?.[0] as File)
            : acceptedFiles?.[0],
        page: advertisementDetails?.page?.map(({ value }) => value),
      });
      if (response.status === httpStatus.OK) {
        onCloseHandler();
      }
    } else {
      const response = await createAdvertisement({
        ...advertisementDetails,
        ad_type: "3",
        ad_link: advertisementDetails.link,
        banner: await convertToBase64(acceptedFiles?.[0] as File),
        page: advertisementDetails?.page?.map(({ value }) => value),
      });

      if (response.status === httpStatus.CREATED) {
        onCloseHandler();
      }
    }
  };

  const onCloseHandler = () => {
    onModalClose();
    reset(defaultValues);
    setAcceptedFiles([]);
    setPreviewBanner("");
    setUpdateId("");
    setIsUpdate(false);
    setErrorMessage("");
  };

  const handleDelete = async (id: string) => {
    const response = await deleteAdvertisement({ id });
    if (response.status === httpStatus.NO_CONTENT) {
      onDelModalClose();
    }
  };

  async function checkValidation() {
    const isValid = await trigger();
    if (!acceptedFiles?.[0] && !previewBanner) {
      setErrorMessage("Please include photos");
    } else {
      setErrorMessage("");
      if (isValid) {
        handleSubmit(onSubmitHandler)();
      }
    }
  }

  return (
    <>
      <div>
        <BreadCrumb
          title={{
            name: "Advertisement",
            route: `${NAVIGATION_ROUTES.ADVANCE_AD}`,
          }}
          items={[
            {
              name: `Advance Ads`,
              route: NAVIGATION_ROUTES.ADVANCE_AD,
            },
          ]}
        />

        <DataTable
          isSearch
          data={advertisementData?.results || []}
          columns={columns}
          btnText={"Add Advertisement"}
          onAction={onModalOpen}
          loading={isFetching}
          searchText={pageParams.search}
          paginationProps={{
            queryPageIndex: pageParams.page,
            queryPageSize: pageParams.limit,
            totalCount: advertisementData?.count ?? 0,
            pageChange: pageChange,
            pageSizeChange: pageSizeChange,
          }}
          setSearchValue={searchText =>
            setPageParams({ ...pageParams, search: searchText })
          }
        />

        <ModalForm
          isModalOpen={isOpen}
          title={isUpdate ? "Edit Advertisement" : "Add Advertisement"}
          closeModal={onCloseHandler}
          resetButttonText={"Cancel"}
          submitButtonText={isUpdate ? "Update" : "Upload"}
          // submitHandler={handleSubmit(onSubmitHandler)}
          isLoading={isCreating || isUpdating}
          submitHandler={() => {
            checkValidation();
          }}
        >
          <>
            <DropzoneComponent
              setAcceptedFiles={setAcceptedFiles}
              helperText="Please upload files"
              imagePreview={previewBanner}
              accept={{
                "image/png": [".png", ".jpeg", ".jpg"],
              }}
            />
            {errorMessage && <Text color="red">{errorMessage}</Text>}

            <FormControl
              control="input"
              size="lg"
              register={register}
              name="link"
              placeholder={"https://go.com"}
              label={"Advertisement Link"}
              error={errors?.link?.message ?? ""}
            />

            <FormControl
              control="multiSelect"
              options={advertisementPlacementOptions}
              label={"Choose the placement of advertisement"}
              name="page"
              register={register}
              placeholder={"Choose the placement of Advertisement"}
              selectControl={control}
              error={errors?.page?.message ?? ""}
            />
          </>
        </ModalForm>

        <ModalForm
          modalSize="md"
          isModalOpen={isDelModalOpen}
          title={"Delete"}
          closeModal={onDelModalClose}
          resetButttonText={"Cancel"}
          submitButtonText={"Yes"}
          isLoading={isDeleting}
          submitHandler={deleteHandleSubmit(
            () => delId !== undefined && handleDelete(delId)
          )}
        >
          <Text>Are you sure you want to delete?</Text>
        </ModalForm>
      </div>
    </>
  );
};

export default AdvanceAd;

import { Stack, useDisclosure, Flex, Text } from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import { getUserDetails } from "@sikaai/components/UserDetails";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";

import {
  useDeleteForm,
  useGetForm,
  useGetFormById,
} from "@sikaai/service/sikaai-form";

import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { CellProps } from "react-table";

const FormBased = () => {
  const [searchValue, setSearchValue] = useState("");
  const [modalId, setModalId] = useState("");
  const [delId, setDelId] = useState("");

  // For customized breadcrumb
  const { id = "", service = "" } = useParams();
  const decodedService = decodeURIComponent(service);

  const [pageParams, setPageParams] = useState({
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
  // React queries
  const { data: tableData, isLoading: tableDataLoading } = useGetForm({
    id: id,
    page: pageParams.page,
    page_size: pageParams.limit,
  });
  const { data, isFetching: isFetchingFormDetails } = useGetFormById({
    id: modalId,
  });
  const { mutateAsync: deleteForm } = useDeleteForm();
  // React queries end

  const {
    isOpen: isModalOpen,
    onOpen: onModalOpen,
    onClose: onModalClose,
  } = useDisclosure();

  const {
    isOpen: isDelModalOpen,
    onOpen: onDelModalOpen,
    onClose: onDelModalClose,
  } = useDisclosure();

  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) =>
          `${(pageParams.page - 1) * pageParams.limit + (index + 1)}.`,
      },
      {
        Header: "Full Name",
        accessor: "full_name",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Address",
        accessor: "address",
      },
      {
        Header: "Phone Number",
        accessor: "phone_number",
      },
      {
        Header: "College",
        accessor: "college",
      },
      {
        Header: "Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const date = row.original?.created_at.substring(0, 10);
          return date;
        },
      },
      {
        Header: "Action",
        Cell: ({ row }: CellProps<{ id: string }>) => {
          const onView = () => {
            setModalId(row.original?.id);
            onModalOpen();
          };
          const onDelete = () => {
            onDelModalOpen();
            setDelId(row.original?.id);
          };
          return (
            <Stack alignItems={"flex-start"}>
              <TableActions onView={onView} onDelete={onDelete} />
            </Stack>
          );
        },
      },
    ],
    []
  );

  return (
    <>
      <BreadCrumb
        title={{
          name: "Admission Test",
          route: `${NAVIGATION_ROUTES.ADMISSION_TEST}`,
        }}
        items={[
          {
            name: decodedService,
            route: `${NAVIGATION_ROUTES.FORM}/${decodedService}/${id}`,
          },
        ]}
      />
      <Flex flexDir={"column"} gap={4}>
        <DataTable
          data={tableData?.results || []}
          loading={tableDataLoading}
          columns={columns}
          searchText={searchValue}
          setSearchValue={setSearchValue}
          paginationProps={{
            queryPageIndex: pageParams.page,
            queryPageSize: pageParams.limit,
            totalCount: tableData?.count ?? 0,
            pageChange: pageChange,
            pageSizeChange: pageSizeChange,
          }}
        />
      </Flex>

      <ModalForm
        isLoading={isFetchingFormDetails}
        isModalOpen={isModalOpen}
        title={"User Details"}
        closeModal={onModalClose}
      >
        {data && getUserDetails({ data })}
      </ModalForm>

      <ModalForm
        modalSize="md"
        isModalOpen={isDelModalOpen}
        title={"Delete"}
        closeModal={onDelModalClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Yes"}
        submitHandler={() => {
          deleteForm(delId);
          onDelModalClose();
        }}
      >
        <Text>Are you sure you want to delete?</Text>
      </ModalForm>
    </>
  );
};

export default FormBased;

import {
  Box,
  Flex,
  Skeleton,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";

import TableActions from "@sikaai/components/common/table/TableActions";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import {
  StudentProfile,
  useGetFeedback,
  useGetFeedbackById,
} from "@sikaai/service/service-feedback";
import { sikaai_colors } from "@sikaai/theme/color";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { CellProps } from "react-table";

const Feedback = () => {
  const [viewId, setViewId] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();
  // Pagination
  const [pageParams, setPageParams] = useState({
    search: "",
    page: 1,
    limit: 10,
  });

  const pageChange = (page: number) => {
    setPageParams({ ...pageParams, page });
  };
  const pageSizeChange = (limit: number) =>
    setPageParams({ ...pageParams, limit, page: 1 });

  const { data: dataFeedback } = useGetFeedback({
    search: pageParams.search,
    page_size: pageParams.limit,
    page: pageParams.page,
  });

  const { data: singleFeedback, isFetching } = useGetFeedbackById(viewId);

  const { reset } = useForm();
  const columns = useMemo(
    () => [
      {
        Header: "S.N.",
        accessor: (_: any, index: number) =>
          `${(pageParams.page - 1) * pageParams.limit + (index + 1)}.`,
      },
      {
        Header: "Username",
        accessor: "student_profile.full_name",
        Cell: ({ row }: CellProps<{ student_profile: StudentProfile }>) => {
          return <Text>{row.original.student_profile.full_name}</Text>;
        },
      },
      {
        Header: "Email",
        accessor: "student_profile.email",
        Cell: ({ row }: CellProps<{ student_profile: StudentProfile }>) => {
          return <Text>{row.original.student_profile.email}</Text>;
        },
      },
      {
        Header: "Contact Number",
        Cell: ({ row }: CellProps<{ student_profile: StudentProfile }>) => {
          return <Text>{row.original.student_profile.phone_number}</Text>;
        },
      },
      {
        Header: "Date",
        accessor: "created_at",
        Cell: ({ row }: CellProps<{ created_at: string }>) => {
          const newDate = row.original?.created_at.substring(0, 10);
          return <Text>{newDate}</Text>;
        },
      },
      {
        Header: "Action",
        Cell: ({ row }: CellProps<{ id: string }>) => {
          const onView = () => {
            setViewId(row.original?.id);
            onOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions onView={onView} />
            </Stack>
          );
        },
      },
    ],
    [pageParams]
  );

  useEffect(() => {
    if (viewId) {
      reset({ ...singleFeedback });
    }
  }, [viewId]);

  const onCloseHandler = () => {
    setViewId("");
    onClose();
  };

  return (
    <>
      <BreadCrumb
        title={{ name: "Feedback", route: NAVIGATION_ROUTES.FEEDBACK }}
        items={[]}
      />

      <DataTable
        columns={columns}
        data={dataFeedback?.results || []}
        loading={isFetching}
        isSearch
        paginationProps={{
          queryPageIndex: pageParams.page,
          queryPageSize: pageParams.limit,
          totalCount: dataFeedback?.count ?? 0,
          pageChange: pageChange,
          pageSizeChange: pageSizeChange,
        }}
        searchText={pageParams.search}
        setSearchValue={searchText =>
          setPageParams({ ...pageParams, search: searchText })
        }
      />
      <ModalForm
        isModalOpen={isOpen}
        title={"Feedback"}
        closeModal={onCloseHandler}
      >
        {isFetching ? (
          <Skeleton height={"200px"} />
        ) : (
          <Box>
            <Box boxShadow="4px 4px 24px 0px #0000000D" p={6} borderRadius={10}>
              <Text fontSize={"lg"} fontWeight={"bold"} mb={4}>
                User Information
              </Text>
              <Flex justifyContent={"space-between"}>
                <Box>
                  <Text color={sikaai_colors.black} fontWeight={"bold"}>
                    User name
                  </Text>
                  <Text color={sikaai_colors.gray_text}>
                    {singleFeedback?.[0]?.student_profile?.full_name}
                  </Text>
                </Box>
                <Box>
                  <Text color={sikaai_colors.black} fontWeight={"bold"}>
                    Email
                  </Text>
                  <Text color={sikaai_colors.gray_text}>
                    {singleFeedback?.[0]?.student_profile?.email}
                  </Text>
                </Box>
                <Box>
                  <Text color={sikaai_colors.black} fontWeight={"bold"}>
                    Mobile no.
                  </Text>
                  <Text color={sikaai_colors.gray_text}>
                    {singleFeedback?.[0]?.student_profile?.phone_number}
                  </Text>
                </Box>
                <Box>
                  <Text color={sikaai_colors.black} fontWeight={"bold"}>
                    Date
                  </Text>
                  <Text color={sikaai_colors.gray_text}>
                    {singleFeedback?.[0]?.created_at.substring(0, 10)}
                  </Text>
                </Box>
              </Flex>
            </Box>

            <Box boxShadow="4px 4px 24px 0px #0000000D" p={6} borderRadius={10}>
              <Text fontSize={"lg"} fontWeight={"bold"} mb={5}>
                Feedback
              </Text>
              <Text>{singleFeedback?.[0]?.content}</Text>
            </Box>
          </Box>
        )}
      </ModalForm>
    </>
  );
};

export default Feedback;

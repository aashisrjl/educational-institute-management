import {
  Avatar,
  Box,
  Flex,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import DataTable from "@sikaai/components/common/table";
import TableActions from "@sikaai/components/common/table/TableActions";
import { sikaai_colors } from "@sikaai/theme/color";
import {
  formatNumberString,
  getImageURL,
  getTypeId,
} from "@sikaai/utils/string";
import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { CellProps } from "react-table";
import { TitleComponent } from "./TitleComponent";

import { WarningYellow } from "@sikaai/assets/svgs";
import {
  useDeleterating,
  useGetAllRating,
} from "@sikaai/service/service-rating";
import { useInitData } from "@sikaai/context/index";
import { tableActionPermission } from "@sikaai/utils/constant";
import { cmsPermissions } from "@sikaai/utils/enum/Subject";

export const RatingView = ({ code }: { code: string }) => {
  const [updateId, setUpdateId] = useState("");
  const location = useLocation();
  const { id: entity_id, type } = getTypeId(location.pathname);

  const initData = useInitData();

  const {
    isOpen: deleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const { data: tableData, isLoading: isDataLoading } = useGetAllRating({
    id: entity_id,
    type,
  });

  const { mutateAsync: deleteRating, isLoading: deleteLoading } =
    useDeleterating();

  const onDeleteRating = async (id: string) => {
    try {
      await deleteRating({
        id: entity_id,
        rating_id: id,
        type,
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
      {
        Header: "User",
        Cell: ({
          row,
        }: CellProps<{ full_name: string; user_profile_picture: string }>) => {
          return (
            <Flex gap={3} alignItems={"center"}>
              <Avatar
                size="sm"
                name={row.original?.full_name}
                src={getImageURL(row.original?.user_profile_picture)}
              />

              <Text>{row.original?.full_name}</Text>
            </Flex>
          );
        },
      },
      {
        Header: "Academic Rating",
        accessor: "academic_rating",
      },
      {
        Header: "Social Life Rating",
        accessor: "social_life",
      },
      {
        Header: "Accomodation Rating",
        accessor: "accommodation",
      },
      {
        Header: "Infrastructure Rating",
        accessor: "infrastructure",
      },
      {
        Header: "Placement Rating",
        accessor: "placement",
      },
      {
        Header: "Faculty Rating",
        accessor: "faculty",
      },
      {
        Header: "Average Rating",
        Cell: ({ row }: CellProps<{ average_rating: string }>) => {
          return (
            <Text>{formatNumberString(row?.original?.average_rating)}</Text>
          );
        },
      },

      {
        Header: "Action",
        Cell: ({
          row,
        }: CellProps<{ id: string; service_type: string; name: string }>) => {
          const onDelete = () => {
            setUpdateId(row.original?.id);
            onDeleteOpen();
          };

          return (
            <Stack alignItems={"flex-start"}>
              <TableActions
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
    setUpdateId("");
    onDeleteClose();
  };

  return (
    <div>
      <ModalForm
        isModalOpen={deleteOpen}
        closeModal={onCloseHandler}
        resetButttonText={"Cancel"}
        submitButtonText={"Confirm"}
        isLoading={deleteLoading}
        modalSize="xs"
        footerJustify="space-between"
        submitHandler={() => onDeleteRating(updateId)}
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

      <TitleComponent code={code} id={entity_id} type={type} heading="Rating" />

      <Box mt={10}>
        <Text
          color={sikaai_colors.primary_500}
          fontSize={"lg"}
          fontWeight={"bold"}
        >
          Rating list
        </Text>
      </Box>
      <DataTable
        data={tableData || []}
        loading={isDataLoading}
        columns={columns}
        // onAction={onModalOpen}
        //   searchText={searchValue}
        //   setSearchValue={setSearchValue}
      />
    </div>
  );
};

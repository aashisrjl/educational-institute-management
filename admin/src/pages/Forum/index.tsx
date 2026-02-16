import { Search2Icon } from "@chakra-ui/icons";
import {
  Box,
  Flex,
  Grid,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import {
  BlueTickIcon,
  DotIcon,
  DoubleCommentIcon,
  RightArrowIcon,
  TrashIcon,
} from "@sikaai/assets/svgs";
import { BreadCrumb } from "@sikaai/components/common/breadCrumb";
import ModalForm from "@sikaai/components/common/Modal/Modal";
import { Pagination } from "@sikaai/components/common/table";
import Spinner from "@sikaai/components/spinner";
import { NAVIGATION_ROUTES } from "@sikaai/routes/routes.constant";
import { useDeleteForum, useGetForum } from "@sikaai/service/sikaai-forum";
import { sikaai_colors } from "@sikaai/theme/color";
import { timeAgo } from "@sikaai/utils/TimeAgoFunction";
import httpStatus from "http-status";
import { debounce } from "lodash";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import NoData from "../NoData";

const Forum = () => {
  const navigate = useNavigate();
  const [delId, setDelId] = useState("");

  const { isOpen, onOpen, onClose } = useDisclosure();
  const { handleSubmit } = useForm();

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

  // Pagination ends

  // react queries
  const { data: forum, isFetching: isFetchingForum } = useGetForum({
    search: pageParams.search,
    page_size: pageParams.limit,
    page: pageParams.page,
  });

  const { mutateAsync: deleteForum } = useDeleteForum();
  // react queries end
  const debouncedResults = useMemo(() => {
    return debounce((e: any) => {
      setPageParams({ ...pageParams, search: e.target.value });
    }, 1000);
  }, []);

  const handleDelete = async (id: string) => {
    const response = await deleteForum(id);
    if (response.status === httpStatus.NO_CONTENT) {
      onClose();
    }
  };
  return (
    <>
      <BreadCrumb
        title={{
          name: "Forums",
          route: `${NAVIGATION_ROUTES.FORUM}`,
        }}
        items={[]}
      />

      <Box bgColor={sikaai_colors.white} p={4} borderRadius={"8px"}>
        <Flex>
          <InputGroup maxW={356}>
            <InputRightElement pointerEvents="none">
              <Search2Icon color="gray.300" />
            </InputRightElement>
            <Input placeholder="Search" onChange={debouncedResults} />
          </InputGroup>
        </Flex>
        {isFetchingForum ? (
          <Spinner height={"20vh"} size={"lg"} />
        ) : forum?.results.length !== 0 ? (
          <>
            {forum?.results?.map(forumItem => {
              return (
                <Grid
                  key={forumItem.id}
                  gap={4}
                  p={4}
                  alignItems={"center"}
                  bgColor={sikaai_colors.light_gray_box}
                  borderRadius={"8px"}
                  border={`1px solid ${sikaai_colors.light_gray_border}`}
                  my={3}
                  cursor={"pointer"}
                  templateColumns="max-content 1fr max-content max-content max-content"
                >
                  <DoubleCommentIcon />
                  <Box
                    onClick={() =>
                      navigate(
                        `${NAVIGATION_ROUTES.FORUM_ANSWER}/${forumItem.id}`
                      )
                    }
                  >
                    <Text
                      fontWeight={600}
                      color={sikaai_colors.light_gray_text}
                    >
                      {forumItem.question_text}
                    </Text>
                    <Flex
                      gap={3}
                      fontSize={"13px"}
                      fontWeight={450}
                      alignItems={"center"}
                      mt={3}
                    >
                      <Text>Started by </Text>
                      <Text color={sikaai_colors.primary}>
                        {forumItem.full_name}
                      </Text>
                      <DotIcon />
                      <Text>{forumItem.total_comments} comments</Text>
                      <DotIcon />
                      <Text color={sikaai_colors.light_gray}>
                        <>{timeAgo(forumItem.created_at)}</>
                      </Text>
                    </Flex>
                  </Box>
                  {/* TODO: when role === admin replied to comment blue tick */}
                  {/* backend api waiting */}
                  {forumItem.is_admin_comment && <BlueTickIcon />}
                  <TrashIcon
                    onClick={() => {
                      onOpen();
                      setDelId(String(forumItem?.id));
                    }}
                  />
                  <RightArrowIcon />
                </Grid>
              );
            })}
            {forum && forum?.count > 5 && (
              <Pagination
                enabled={true}
                queryPageSize={pageParams.limit}
                pageSizeChange={pageSizeChange}
                queryPageIndex={pageParams.page}
                pageChange={pageChange}
                totalCount={forum?.count ?? 0}
              />
            )}
          </>
        ) : (
          <NoData />
        )}
      </Box>
      <ModalForm
        modalSize="md"
        isModalOpen={isOpen}
        title={"Delete"}
        closeModal={onClose}
        resetButttonText={"Cancel"}
        submitButtonText={"Yes"}
        submitHandler={handleSubmit(
          () => delId !== undefined && handleDelete(delId)
        )}
      >
        <Text> Are you sure you want to delete?</Text>
      </ModalForm>
    </>
  );
};

export default Forum;

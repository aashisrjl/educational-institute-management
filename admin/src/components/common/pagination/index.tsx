import { Flex, HStack, Text } from "@chakra-ui/react";
import ReactPaginate from "react-paginate";
import "./style.css";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { sikaai_colors } from "@sikaai/theme/color";

interface PaginationProps {
  pageCount: number;
  handlePageChange?: (page: number) => void;
  currentPage: number;
}

export const ReactPagination = ({
  pageCount,
  handlePageChange,
  currentPage,
}: PaginationProps) => {
  return (
    <HStack
      as={ReactPaginate}
      listStyleType={"none"}
      breakLabel={<Text>...</Text>}
      nextLabel={
        <Flex
          bgColor={sikaai_colors.gray}
          borderRadius={"full"}
          height={8}
          width={8}
          p={5}
          fontSize="sm"
          fontWeight="medium"
          alignItems={"center"}
          justifyContent={"center"}
          display={currentPage === Math.ceil(pageCount) - 1 ? "none" : "flex"}
        >
          <ChevronRightIcon />
        </Flex>
      }
      className="pagination"
      onPageChange={(event: { selected: number }) =>
        handlePageChange && handlePageChange(event.selected + 1)
      }
      pageCount={pageCount}
      previousLabel={
        <Flex
          bgColor={sikaai_colors.gray}
          borderRadius={"full"}
          height={8}
          width={8}
          p={5}
          justifyContent={"center"}
          fontSize="sm"
          fontWeight="medium"
          alignItems={"center"}
          display={currentPage === 0 ? "none" : "flex"}
        >
          <ChevronLeftIcon />
        </Flex>
      }
      renderOnZeroPageCount={null}
      forcePage={pageCount > 0 ? currentPage : -1}
    />
  );
};

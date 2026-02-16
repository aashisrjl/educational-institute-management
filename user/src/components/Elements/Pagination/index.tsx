import { Flex, HStack, Text, useBreakpointValue } from '@chakra-ui/react';
import { AngleLeft, AngleRight } from '@eduPlatform/assets/svg';
import ReactPaginate from 'react-paginate';
import './style.css';
import { PaginationProps } from './type';
export const Pagination = ({
  pageCount,
  setOnClick,
  currentPage,
}: PaginationProps) => {
  const handlePageClick = (event: { selected: number }) => {
    setOnClick(event.selected);
  };
  const pageRangeDisplayed = useBreakpointValue({
    base: pageCount > 5 ? 1 : 3,
    lg: 3,
  });
  return (
    <HStack
      as={ReactPaginate}
      pageRangeDisplayed={pageRangeDisplayed}
      listStyleType={'none'}
      marginPagesDisplayed={pageRangeDisplayed}
      breakLabel={<Text>...</Text>}
      nextLabel={
        <Flex
          alignItems={'center'}
          display={currentPage === Math.ceil(pageCount) - 1 ? 'none' : 'flex'}
        >
          <Text
            fontWeight={500}
            justifyContent={'space-between'}
            display={{ base: 'none', sm: 'flex' }}
          >
            Next
          </Text>
          <AngleRight />
        </Flex>
      }
      className="pagination"
      onPageChange={handlePageClick}
      pageCount={pageCount}
      previousLabel={
        <Flex
          alignItems={'center'}
          display={currentPage === 0 ? 'none' : 'flex'}
        >
          <AngleLeft />
          <Text
            fontWeight={500}
            justifyContent={'space-between'}
            display={{ base: 'none', sm: 'flex' }}
          >
            Previous
          </Text>
        </Flex>
      }
      renderOnZeroPageCount={null}
      forcePage={pageCount > 0 ? currentPage : -1}
    />
  );
};

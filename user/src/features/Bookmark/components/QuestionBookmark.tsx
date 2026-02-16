import { Spinner, VStack } from '@chakra-ui/react';
import { Pagination } from '@eduPlatform/components/Elements/Pagination';
import { ScrollToTop } from '@eduPlatform/components/Elements/ScrollToTop';
import { NotFound } from '@eduPlatform/components/ErrorPage';
import { parseQueryString } from '@eduPlatform/utility/parseQueryString';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { bookmarksSize } from '../constants';
import { useGetBookmarkListQuery } from '../hooks';
import { SearchBookmarkType } from '../type';
import { ExamBookmark } from './ExamBookmark';

export const QuestionBookmark = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const search = useLocation().search ?? '';
  const { name } = parseQueryString(search) ?? ('' as SearchBookmarkType);
  const { data: bookmark, isLoading } = useGetBookmarkListQuery(
    currentPage + 1,
    name,
  );
  return (
    <VStack width={'100%'} gap={5}>
      <ScrollToTop state={currentPage} />
      {isLoading ? (
        <Spinner />
      ) : !bookmark?.questions?.length ? (
        <NotFound />
      ) : (
        bookmark?.questions?.map(({ id, question_detail }, index) => (
          <ExamBookmark
            bookmark_id={id}
            bookmark_no={index + 1}
            question={question_detail}
            key={index}
          />
        ))
      )}
      <Pagination
        currentPage={currentPage}
        pageCount={(bookmark?.totalCount ?? 0) / bookmarksSize}
        setOnClick={setCurrentPage}
      />
    </VStack>
  );
};

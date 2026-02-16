import {
  LIST_BOOKMARK_KEY,
  REMOVE_BOOKMARK_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { APIPaginationResponse } from '@eduPlatform/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { BOOKMARK_API_ENDPOINTS } from '../../api';
import { BookMarkDataType } from '../../type';
import { bookmarksSize } from '../../constants';

const get_bookmarks = (currentPage: number, name?: string) => {
  return httpClient.get<APIPaginationResponse<BookMarkDataType[]>>(
    BOOKMARK_API_ENDPOINTS.GET_BOOKMARKS,
    {
      params: {
        page: currentPage,
        page_size: bookmarksSize,
        search: name,
      },
    },
  );
};

const remove_bookmark = (id: number) => {
  return httpClient.delete(
    pathWithTrailingSlash(BOOKMARK_API_ENDPOINTS.REMOVE_BOOKMARK, { id: id }),
  );
};

export const useGetBookmarkListQuery = (currentPage: number, name?: string) => {
  return useQuery({
    queryKey: [LIST_BOOKMARK_KEY, currentPage, name],
    queryFn: () => get_bookmarks(currentPage, name),
    select: (response) => {
      return {
        totalCount: response?.data?.data?.count,
        questions: response?.data?.data?.results,
      };
    },
  });
};

export const useRemoveBookmarkQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [REMOVE_BOOKMARK_KEY],
    mutationFn: remove_bookmark,
    onSuccess: () => {
      toast.success('Removed Successfully');
      queryClient.invalidateQueries({ queryKey: [LIST_BOOKMARK_KEY] });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};

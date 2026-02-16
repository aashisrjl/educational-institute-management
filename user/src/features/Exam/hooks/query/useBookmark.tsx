import {
  ADD_BOOKMARK_KEY,
  LIST_BOOKMARK_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { EXAM_API_ENDPOINTS } from '../../api';
import { BookMarkType } from '../../type';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import toast from 'react-hot-toast';

const add_bookmark = (data: BookMarkType) => {
  return httpClient.post(EXAM_API_ENDPOINTS.ADD_BOOKMARK, data);
};

export const useAddBookmarkQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [ADD_BOOKMARK_KEY],
    mutationFn: add_bookmark,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: [LIST_BOOKMARK_KEY],
      });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      toast.error(error?.response?.data?.message);
    },
  });
};

import { INSTITUTION_BOOKMARKS_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { ErrorMessage } from '@eduPlatform/utility/error';

const addBookmark = ({
  id,
  entity_type,
}: {
  id: number;
  entity_type: string;
}) => {
  return httpClient.post(INSTITUTION_API_ENDPOINTS.ADD_BOOKMARKS, {
    entity_id: id,
    entity_type,
  });
};

export const useAddInstitutionBookmark = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [INSTITUTION_BOOKMARKS_KEY],
    mutationFn: addBookmark,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: [INSTITUTION_BOOKMARKS_KEY],
      });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      toast.error(ErrorMessage.responseError(error));
    },
  });
};

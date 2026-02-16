import { INSTITUTION_BOOKMARKS_KEY } from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { E_LEARNING_ENDPOINTS } from '../../api';

const addWatchLater = ({
  id,
  entity_type,
}: {
  id: number;
  entity_type: string;
}) => {
  return httpClient.post(E_LEARNING_ENDPOINTS.WATCH_LATER, {
    entity_id: id,
    entity_type,
  });
};

export const useAddWatchLater = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [INSTITUTION_BOOKMARKS_KEY],
    mutationFn: addWatchLater,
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

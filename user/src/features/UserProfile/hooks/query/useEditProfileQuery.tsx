import {
  EDIT_PROFILE_KEY,
  LIVE_EXAM_LIST_KEY,
  VIEW_PROFILE_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { HTTPCLIENT_ERROR_TYPE } from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { PROFILE_API_ENDPOINT } from '../../api';
import editProfileSchema from '../../schema/edit_profile';
import { toFormData } from 'axios';

const editProfile = (data: z.infer<typeof editProfileSchema>) => {
  const { education_level, ...restdata } = data;
  return httpClient.patch(
    PROFILE_API_ENDPOINT.EDIT_PROFILE,
    toFormData({
      ...restdata,
      education_level: Number(education_level),
    }),
  );
};

export const useEditProfileQuery = (onClose: () => void) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [EDIT_PROFILE_KEY],
    mutationFn: editProfile,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: [VIEW_PROFILE_KEY] });
      queryClient.invalidateQueries({ queryKey: [LIVE_EXAM_LIST_KEY] });
      toast.success(response?.data?.message);
      onClose();
    },
    onError: (
      error: HTTPCLIENT_ERROR_TYPE<z.infer<typeof editProfileSchema>>,
    ) => {
      const message =
        ErrorMessage.responseError<z.infer<typeof editProfileSchema>>(error);
      if (message) toast.error(message);
    },
  });
};

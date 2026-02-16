import {
  APPLY_LEVEL_LIST_KEY,
  INSTITUTION_LIST_KEY,
} from '@eduPlatform/constants/queryKeys';
import { Institutions } from '@eduPlatform/enum';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { IAPIResponse } from '@eduPlatform/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { CourseDetailType } from '../../types';

type ApplyInstitutionDataType = {
  slug: string;
  classification_id: number;
  classification_type: string;
  parent_name: string;
  parent_phone_number: string;
  entity_type: string;
};

const getLevelList = (slug: string, enitity_type: string) => {
  return httpClient.get<IAPIResponse<CourseDetailType[]>>(
    pathWithTrailingSlash(
      INSTITUTION_API_ENDPOINTS[
        enitity_type === Institutions.college
          ? 'APPLY_COURSE_LIST'
          : 'APPLY_SCHOOL_LEVEL_LIST'
      ],
      {
        id: slug,
      },
    ),
  );
};

const applyForInstitution = (data: ApplyInstitutionDataType) => {
  const {
    slug,
    entity_type,
    classification_id,
    classification_type,
    parent_phone_number,
    parent_name,
  } = data;
  return httpClient.post(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.APPLY_INSTITUTION, {
      entity_id: slug,
      entity_type,
    }),
    {
      classification_id,
      classification_type,
      parent_name,
      parent_phone_number,
    },
  );
};

export const useApplyLevelList = (
  slug: string,
  enitity_type: string,
  isEnabled: boolean,
) => {
  return useQuery({
    queryKey: [APPLY_LEVEL_LIST_KEY, enitity_type, slug],
    queryFn: () => getLevelList(slug, enitity_type),
    enabled: isEnabled,
    select: (response) => response?.data?.data,
  });
};

export const useApplyForInstitution = () => {
  return useMutation({
    mutationKey: [INSTITUTION_LIST_KEY],
    mutationFn: applyForInstitution,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};

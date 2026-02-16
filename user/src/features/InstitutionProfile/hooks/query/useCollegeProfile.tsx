import {
  COLLEGE_DETAILS,
  SCHOOL_DETAILS,
  UNIVERSITY_DETAIL,
  VIEW_COUNTS,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useMutation, useQuery } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import {
  CollegeProfileType,
  SchoolProfileType,
  UniversityProfileType,
  ViewUpdatesType,
} from '../../types';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import toast from 'react-hot-toast';

const getCollegeProfile = (id: string) => {
  return httpClient.get<IAPIResponse<CollegeProfileType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.COLLEGE_PROFILE, {
      id: id,
    }),
  );
};

const getSchoolProfile = (slug: string) => {
  return httpClient.get<IAPIResponse<SchoolProfileType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.SCHOOL_PROFILE, {
      id: slug,
    }),
  );
};

const getUniversityProfile = (slug: string) => {
  return httpClient.get<IAPIResponse<UniversityProfileType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.UNIVERSITY_PROFILE, {
      id: slug,
    }),
  );
};

const updateViewCounts = (data: ViewUpdatesType) => {
  return httpClient.patch(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.VIEW_INSTITUTION, {
      entity_id: data.entity_id,
      entity_type: data.entity_type,
    }),
  );
};

export const useCollegeProfile = (id: string) => {
  return useQuery({
    queryKey: [COLLEGE_DETAILS, id],
    queryFn: () => getCollegeProfile(id),
    select: (response) => response?.data?.data,
  });
};

export const useSchoolProfile = (slug: string) => {
  return useQuery({
    queryKey: [SCHOOL_DETAILS, slug],
    queryFn: () => getSchoolProfile(slug),
    select: (response) => response?.data?.data,
  });
};

export const useUniversityProfile = (slug: string) => {
  return useQuery({
    queryKey: [UNIVERSITY_DETAIL, slug],
    queryFn: () => getUniversityProfile(slug),
    select: (response) => response?.data?.data,
  });
};

export const useViewCountInstitutions = () => {
  return useMutation({
    mutationKey: [VIEW_COUNTS],
    mutationFn: updateViewCounts,
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};

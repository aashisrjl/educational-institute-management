import {
  COLLEGE_COMPARE_KEY,
  GET_ALL_COURSE_LIST_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import {
  IAPIPaginationResponseWithData,
  IAPIResponse,
} from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { CourseCompareType, CourseListType } from '../../types';

const compareCourses = async (
  compared_course: number,
  initial_course: number,
) => {
  try {
    const response = await httpClient.get<IAPIResponse<CourseCompareType[]>>(
      INSTITUTION_API_ENDPOINTS.COURSE_COMPARE,
      {
        params: {
          compared_course,
          initial_course,
        },
      },
    );
    return response;
  } catch (e: unknown) {
    const error = e as HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>;
    toast.error(error?.response?.data?.message);
    throw e;
  }
};

const getAllCourseList = <T>({
  search,
  page,
  pageSize,
}: {
  search?: Record<string, string>;
  page?: number;
  pageSize?: number;
}) => {
  return httpClient.get<T>(INSTITUTION_API_ENDPOINTS.ALL_COURSE_LIST, {
    params: { course_type: 'cms', ...search, page, page_size: pageSize },
  });
};

export const useCourseCompare = (
  compared_college: number,
  initial_college: number,
  isEnabled: boolean,
) => {
  return useQuery({
    queryKey: [COLLEGE_COMPARE_KEY, compared_college, initial_college],
    queryFn: () => compareCourses(compared_college, initial_college),
    select: (response) => response?.data?.data,
    enabled: isEnabled,
  });
};

export const useAllCourseList = <
  T extends
    | IAPIResponse<CourseListType[]>
    | IAPIPaginationResponseWithData<CourseListType[]>,
>({
  isDisabled,
  search,
  page,
  pageSize,
}: {
  isDisabled?: boolean;
  search?: Record<string, string>;
  page?: number;
  pageSize?: number;
}) => {
  return useQuery({
    queryKey: [GET_ALL_COURSE_LIST_KEY, search, page],
    queryFn: () => getAllCourseList<T>({ search, page, pageSize }),
    select: ({ data }) => data,
    enabled: !isDisabled,
  });
};

import { httpClient } from '@eduPlatform/lib';
import { LANDING_API_ENDPOINTS } from '../../api';
import { IAPIResponse } from '@eduPlatform/types';
import { CourseResponse } from '../../types';
import { useQuery } from '@tanstack/react-query';

const getCourses = () => {
  return httpClient.get<IAPIResponse<CourseResponse[]>>(
    LANDING_API_ENDPOINTS.COURSES,
  );
};

export const useCourseList = () => {
  return useQuery({
    queryKey: [LANDING_API_ENDPOINTS.COURSES],
    queryFn: getCourses,
    select: (response) => response?.data?.data,
  });
};

import {
  COURSE_DETAIL,
  COURSE_LIST,
  SYLLABUS_DETAIL,
  SYLLABUS_LIST_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useQuery } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import {
  CourseFeeType,
  InstitutionListFilter,
  CourseType,
  SyllabusDataType,
  SyllabusType,
} from '../../types';
import { Institutions } from '@eduPlatform/enum';

const getCourseList = (slug: string, entity_type: string) => {
  return httpClient.get<IAPIResponse<CourseFeeType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.COURSE_LIST, {
      entity_type,
      entity_id: slug,
    }),
  );
};

const getCourseDetail = (id: string) => {
  return httpClient.get<IAPIResponse<CourseType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.COURSE_DETAIL, {
      id: id,
    }),
  );
};

const getSyllabusDetail = (id: string) => {
  return httpClient.get<IAPIResponse<SyllabusType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.SYLLABUS_DETAIL, {
      id: id,
    }),
  );
};

const getSyllabusList = (syllabus_id: number, level_no: number) => {
  return httpClient.get<IAPIResponse<SyllabusDataType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.SYLLABUS_LIST, {
      syllabus_id,
      level_no,
    }),
  );
};

export const useCourseListQuery = (slug: string, entity_type: string) => {
  return useQuery({
    queryKey: [COURSE_LIST, slug, entity_type],
    queryFn: () => getCourseList(slug, entity_type),
    select: (response) => response?.data?.data,
  });
};

export const useCourseDetail = (id: string) => {
  return useQuery({
    queryKey: [COURSE_DETAIL, id],
    queryFn: () => getCourseDetail(id),
    select: (response) => response?.data?.data,
  });
};

export const useSyllabusDetail = (id: string) => {
  return useQuery({
    queryKey: [SYLLABUS_DETAIL, id],
    queryFn: () => getSyllabusDetail(id),
    select: (response) => response?.data?.data,
  });
};

export const useSyllabusList = (
  syllabus_id: number,
  level_no: number,
  isEnabled: boolean,
) => {
  return useQuery({
    queryKey: [SYLLABUS_LIST_KEY, syllabus_id, level_no, isEnabled],
    queryFn: () => getSyllabusList(syllabus_id, level_no),
    select: (response) =>
      response?.data?.data?.map(
        ({ subject_name, subject_code, credit_hour }, index) => {
          return { index: index + 1, subject_name, subject_code, credit_hour };
        },
      ),
    enabled: isEnabled,
  });
};

const getFilters = (type: string) => {
  return httpClient.get<IAPIResponse<InstitutionListFilter>>(
    type === Institutions.course
      ? INSTITUTION_API_ENDPOINTS.FILTERS.COURSE
      : type === Institutions.college
        ? INSTITUTION_API_ENDPOINTS.FILTERS.COLLEGE
        : type === Institutions.school
          ? INSTITUTION_API_ENDPOINTS.FILTERS.SCHOOL
          : INSTITUTION_API_ENDPOINTS.FILTERS.UNIVERSITY,
  );
};

export const useGetFilters = (type: string) => {
  return useQuery({
    queryKey: [INSTITUTION_API_ENDPOINTS.FILTERS, type],
    queryFn: () => getFilters(type),
    select: ({ data }) => data?.data,
  });
};

import { ALL_INSTITUTION_LIST } from '@eduPlatform/constants/queryKeys';
import { Institutions } from '@eduPlatform/enum';
import { httpClient } from '@eduPlatform/lib';
import {
  IAPIPaginationResponseWithData,
  IAPIResponse,
} from '@eduPlatform/types';
import { useQuery } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import {
  CollegeListType,
  SchoolListType,
  UniversityListType,
} from '../../types';

const getInstitutionList = ({
  entity_type,
  searchParams,
  pageSize,
  currentPage,
}: {
  entity_type: string;
  searchParams?: { [key: string]: string };
  pageSize?: number;
  currentPage?: number;
}) => {
  return httpClient.get<
    IAPIPaginationResponseWithData<
      SchoolListType[] | CollegeListType[] | UniversityListType[]
    >
  >(
    entity_type === Institutions.college
      ? INSTITUTION_API_ENDPOINTS.COLLEGE_LIST
      : entity_type === Institutions.university
        ? INSTITUTION_API_ENDPOINTS.UNIVERSITY_LIST
        : INSTITUTION_API_ENDPOINTS.SCHOOL_LIST,
    {
      params: {
        ...searchParams,
        [entity_type === Institutions.college
          ? 'college_type'
          : entity_type === Institutions.university
            ? 'university_type'
            : 'school_type']: 'cms',
        page: currentPage,
        page_size: pageSize,
      },
    },
  );
};

export const useGetAllInstitutionList = ({
  entity_type,
  searchParams,
  pageSize,
  currentPage,
}: {
  entity_type: string;
  searchParams?: { [key: string]: string };
  pageSize?: number;
  currentPage?: number;
}) => {
  return useQuery({
    queryKey: [ALL_INSTITUTION_LIST, entity_type, searchParams, currentPage],
    queryFn: () =>
      getInstitutionList({ entity_type, searchParams, pageSize, currentPage }),
    select: (response) => {
      const pageCount = response?.data?.data?.page_count;
      const institutions = response?.data?.data?.results.map(
        (institutionData) => {
          if ('school_detail' in institutionData) {
            const { school_detail, ...rest } = institutionData;
            return {
              institution_detail: school_detail,
              ...rest,
            };
          }
          if ('university_detail' in institutionData) {
            const { university_detail, ...rest } = institutionData;
            return { institution_detail: university_detail, ...rest };
          }
          if ('college_detail' in institutionData) {
            const { college_detail, ...rest } = institutionData;
            return { institution_detail: college_detail, ...rest };
          }
        },
      );
      return { pageCount, institutions };
    },
  });
};

const getAllColleges = () => {
  return httpClient.get<IAPIResponse<CollegeListType[]>>(
    INSTITUTION_API_ENDPOINTS.COLLEGE_LIST,
    { params: { college_type: 'cms' } },
  );
};

export const useGetAllColleges = (isDisabled?: boolean) => {
  return useQuery({
    queryKey: [ALL_INSTITUTION_LIST],
    queryFn: () => getAllColleges(),
    select: (response) => response?.data?.data,
    enabled: !isDisabled,
  });
};

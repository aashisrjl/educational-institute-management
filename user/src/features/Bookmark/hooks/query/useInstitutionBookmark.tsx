import {
  INSTITUTION_BOOKMARKS_KEY,
  REMOVE_BOOKMARK_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { APIPaginationResponse } from '@eduPlatform/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { BOOKMARK_API_ENDPOINTS } from '../../api';
import { bookmarksSize } from '../../constants';
import { InstitutionBookmarkType } from '../../type';

const getInstitutionBookmarks = (
  entityType: string,
  currentPage: number,
  name?: string,
) => {
  return httpClient.get<APIPaginationResponse<InstitutionBookmarkType[]>>(
    BOOKMARK_API_ENDPOINTS.GET_INSTITUTION_BOOKMARK,
    {
      params: {
        entity_type: entityType,
        page: currentPage,
        page_size: bookmarksSize,
        search: name,
      },
    },
  );
};

const removeInstitutionBookmark = ({
  id,
  entity_type,
}: {
  id: number;
  entity_type: string;
}) => {
  return httpClient.delete(
    pathWithTrailingSlash(BOOKMARK_API_ENDPOINTS.REMOVE_INSTITUTION_BOOKMARK, {
      id: id,
    }),
    {
      params: {
        entity_type,
      },
    },
  );
};

export const useGetInstitutionBookmark = (
  entityType: string,
  currentPage: number,
  name?: string,
) => {
  return useQuery({
    queryKey: [INSTITUTION_BOOKMARKS_KEY, entityType, currentPage, name],
    queryFn: () => getInstitutionBookmarks(entityType, currentPage, name),
    select: (response) => {
      const institutions = response?.data?.data?.results?.map(
        ({ entity_details, ...restData }) => {
          if ('school_detail' in entity_details) {
            const { school_detail, ...rest } = entity_details;
            return {
              ...restData,
              entity_details: {
                institution_detail: school_detail,
                ...rest,
              },
            };
          }
          if ('university_detail' in entity_details) {
            const { university_detail, ...rest } = entity_details;
            return {
              ...restData,
              entity_details: {
                institution_detail: university_detail,
                ...rest,
              },
            };
          }
          if ('college_detail' in entity_details) {
            const { college_detail, ...rest } = entity_details;
            return {
              ...restData,
              entity_details: { institution_detail: college_detail, ...rest },
            };
          } else {
            return { entity_details, ...restData };
          }
        },
      );
      return {
        institutions: institutions as InstitutionBookmarkType[],
        totalCount: response?.data?.data?.count,
      };
    },
  });
};

export const useRemoveInstitutionBookmark = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [REMOVE_BOOKMARK_KEY],
    mutationFn: removeInstitutionBookmark,
    onSuccess: () => {
      toast.success('Removed Successfully');
      queryClient.invalidateQueries({ queryKey: [INSTITUTION_BOOKMARKS_KEY] });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError<NonFieldErrorType>(error);
      toast.error(message);
    },
  });
};

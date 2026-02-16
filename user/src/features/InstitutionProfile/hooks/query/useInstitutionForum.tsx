import {
  ADD_FORUM_QUESTION_KEY,
  FORUM_COMMENTS_KEY,
  FORUM_QUESTION_KEY,
} from '@eduPlatform/constants/queryKeys';
import { httpClient } from '@eduPlatform/lib';
import { IAPIPaginationResponse, IAPIResponse } from '@eduPlatform/types';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';

import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import toast from 'react-hot-toast';
import { forumPagesize } from '../../constants';
import { useForumStore } from '../../store/useForumStore';
import {
  CommentLikeParams,
  ForumCommentPostType,
  ForumCommentsType,
  ForumQuestionType,
  ForumReportParams,
  PostLikeParams,
} from '../../types';

type ForumResponseType = {
  data: IAPIPaginationResponse<ForumQuestionType[]>;
};

const getForumQuestion = ({
  currentPage,
  entity_type,
  slug,
  isMyDoubts,
}: {
  currentPage: number;
  entity_type?: string;
  slug?: string;
  isMyDoubts?: boolean;
}) => {
  return httpClient.get<ForumResponseType>(
    isMyDoubts
      ? INSTITUTION_API_ENDPOINTS.BOOKMARKS_FORUM
      : INSTITUTION_API_ENDPOINTS.FORUM_QUESTION,
    {
      params: {
        entity_type: entity_type,
        slug: slug,
        page: currentPage,
        page_size: forumPagesize,
      },
    },
  );
};

const getForumComment = (id: number) => {
  return httpClient.get<IAPIResponse<ForumCommentsType[]>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.FORUM_COMMENTS, {
      forum_id: id,
    }),
  );
};

const postForumComment = (data: ForumCommentPostType) => {
  const { forum_id, ...rest } = data;
  return httpClient.post(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.FORUM_COMMENTS, {
      forum_id: forum_id,
    }),
    { ...rest },
  );
};

export const askForumQuestion = (data: {
  question_text?: string;
  base_64_image?: string;
  entity_type?: string;
  slug?: string;
  image_name?: string;
}) => {
  return httpClient.post(
    INSTITUTION_API_ENDPOINTS.FORUM_QUESTION,
    { ...data },
    {
      params: data?.entity_type &&
        data?.slug && { entity_type: data?.entity_type, slug: data?.slug },
    },
  );
};

export const useGetForumQuestion = ({
  currentPage,
  entity_type,
  slug,
  isMyDoubts,
}: {
  currentPage: number;
  entity_type?: string;
  slug?: string;
  isMyDoubts?: boolean;
}) => {
  return useQuery({
    queryKey: [FORUM_QUESTION_KEY, currentPage, entity_type, slug, isMyDoubts],
    queryFn: () =>
      getForumQuestion({ currentPage, entity_type, slug, isMyDoubts }),
    select: (response) => {
      return {
        totalCount: response?.data?.data?.count,
        results: response?.data?.data?.results,
      };
    },
  });
};

export const useGetForumComments = () => {
  const { addForumComments } = useForumStore();
  return useMutation({
    mutationKey: [FORUM_COMMENTS_KEY],
    mutationFn: getForumComment,
    onSuccess: (response, variable) => {
      addForumComments({ forumId: variable, comments: response?.data?.data });
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

export const useAskForumQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [ADD_FORUM_QUESTION_KEY],
    mutationFn: askForumQuestion,
    onSuccess: (response) => {
      queryClient.invalidateQueries({
        queryKey: [FORUM_QUESTION_KEY],
      });
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

export const useCommentForumQuestion = () => {
  const { updateForumComments, updateForumReply, updateCommentCount } =
    useForumStore();
  return useMutation({
    mutationKey: [ADD_FORUM_QUESTION_KEY],
    mutationFn: postForumComment,
    onSuccess: (response, variable) => {
      variable?.parent
        ? updateForumReply({
            forumId: variable?.forum_id,
            comments: response?.data?.data,
          })
        : updateForumComments({
            forumId: variable?.forum_id,
            comments: response?.data?.data,
          });
      updateCommentCount(variable?.forum_id);
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

const reportForum = (data: ForumReportParams) => {
  return httpClient.post(INSTITUTION_API_ENDPOINTS.REPORT_FORUM, data);
};

export const useReportForum = () => {
  return useMutation({
    mutationKey: [INSTITUTION_API_ENDPOINTS.REPORT_FORUM],
    mutationFn: reportForum,
    onSuccess: () => {
      toast.success('Reported successfully');
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

const postLike = (data: PostLikeParams) => {
  return httpClient.post(INSTITUTION_API_ENDPOINTS.LIKE_FORUM, data);
};

export const useLikeForum = () => {
  return useMutation({
    mutationKey: [INSTITUTION_API_ENDPOINTS.LIKE_FORUM],
    mutationFn: postLike,
  });
};

const commentLike = (data: CommentLikeParams) => {
  const { entity_id, entity_type } = data;
  return httpClient.post(INSTITUTION_API_ENDPOINTS.LIKE_FORUM, {
    entity_id,
    entity_type,
  });
};

export const useLikeComment = () => {
  const { updateComment, updateReply } = useForumStore();
  return useMutation({
    mutationKey: [INSTITUTION_API_ENDPOINTS.LIKE_FORUM],
    mutationFn: commentLike,
    onSuccess: (response, variable) => {
      variable?.type === 'reply'
        ? updateReply({
            forumId: variable?.forumId,
            commentId: variable?.parentId ?? 0,
            replyId: variable?.entity_id,
            replies: response?.data?.data,
          })
        : updateComment({
            commentId: variable?.entity_id,
            forumId: variable?.forumId ?? 0,
            comments: response?.data?.data,
          });
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

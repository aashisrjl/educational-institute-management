import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { INSTITUTION_API_ENDPOINTS } from '../../api';
import { httpClient } from '@eduPlatform/lib';
import { pathWithTrailingSlash } from '@eduPlatform/utility/generateRoutes';
import { IAPIResponse } from '@eduPlatform/types';
import {
  CommentEditType,
  ForumCommentsType,
  ForumEditType,
  ForumQuestionType,
} from '../../types';
import { useForumStore } from '../../store/useForumStore';
import toast from 'react-hot-toast';
import {
  HTTPCLIENT_ERROR_TYPE,
  NonFieldErrorType,
} from '@eduPlatform/lib/types';
import { ErrorMessage } from '@eduPlatform/utility/error';
import { FORUM_QUESTION_KEY } from '@eduPlatform/constants/queryKeys';

const getSingleForum = (id: number) => {
  return httpClient.get<IAPIResponse<ForumQuestionType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.FORUM_DETAIL, {
      id: `${id}`,
    }),
  );
};

export const useSingleForum = (id: number, enabled: boolean) => {
  return useQuery({
    queryKey: [INSTITUTION_API_ENDPOINTS.FORUM_DETAIL, id],
    queryFn: () => getSingleForum(id),
    select: (response) => response?.data?.data,
    enabled,
  });
};

const getSingleComment = (id: number, forum: number) => {
  return httpClient.get<IAPIResponse<ForumCommentsType>>(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.COMMENT_DETAIL, {
      id: `${id}`,
      forum: `${forum}`,
    }),
  );
};

export const useSingleComment = (
  id: number,
  forum: number,
  enabled: boolean,
) => {
  return useQuery({
    queryKey: [INSTITUTION_API_ENDPOINTS.COMMENT_DETAIL, id, forum],
    queryFn: () => getSingleComment(id, forum),
    select: (response) => response?.data?.data,
    enabled,
  });
};

const editComment = (data: CommentEditType) => {
  const { id, forumId, ...rest } = data;
  return httpClient.patch(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.COMMENT_DETAIL, {
      id: `${id}`,
      forum: `${forumId}`,
    }),
    { ...rest },
  );
};

export const useEditComments = () => {
  const { updateComment, updateReply } = useForumStore();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [INSTITUTION_API_ENDPOINTS.COMMENT_DETAIL],
    mutationFn: editComment,
    onSuccess: (response, variable) => {
      variable?.type === 'reply'
        ? updateReply({
            forumId: variable?.forumId,
            commentId: variable?.parentId ?? 0,
            replyId: variable?.id,
            replies: response?.data?.data,
          })
        : updateComment({
            commentId: variable?.id,
            forumId: variable?.forumId ?? 0,
            comments: response?.data?.data,
          });
      queryClient.invalidateQueries({
        queryKey: [INSTITUTION_API_ENDPOINTS.COMMENT_DETAIL],
      });
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

const editForum = (data: ForumEditType) => {
  const { id, ...rest } = data;
  return httpClient.patch(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.FORUM_DETAIL, {
      id: `${id}`,
    }),
    { ...rest },
  );
};

export const useEditForum = () => {
  const { resetState } = useForumStore();
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [INSTITUTION_API_ENDPOINTS.COMMENT_DETAIL],
    mutationFn: editForum,
    onSuccess: (response) => {
      resetState();
      queryClient.invalidateQueries({ queryKey: [FORUM_QUESTION_KEY] });
      queryClient.invalidateQueries({
        queryKey: [INSTITUTION_API_ENDPOINTS.FORUM_DETAIL],
      });
      toast.success(response?.data?.message);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

const deleteForum = (id: number) => {
  return httpClient.delete(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.FORUM_DETAIL, { id }),
  );
};

export const useDeleteForum = () => {
  const queryClient = useQueryClient();
  const { resetState } = useForumStore();
  return useMutation({
    mutationFn: deleteForum,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FORUM_QUESTION_KEY] });
      resetState();
      toast.success('Deleted Successfully');
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

const deleteComments = (data: {
  id: number;
  forum_id: number;
  comment_id?: number;
}) => {
  return httpClient.delete(
    pathWithTrailingSlash(INSTITUTION_API_ENDPOINTS.COMMENT_DETAIL, {
      forum: data.forum_id,
      id: data.id,
    }),
  );
};

export const useDeleteComments = () => {
  const {
    deleteComment: deleteCommentState,
    updateCommentCount,
    deleteReply,
  } = useForumStore();
  return useMutation({
    mutationFn: deleteComments,
    onSuccess: (_, variable) => {
      toast.success('Deleted Successfully');
      variable.comment_id
        ? deleteReply(variable.forum_id, variable.comment_id, variable.id)
        : deleteCommentState(variable.forum_id, variable.id);
      !variable.comment_id && updateCommentCount(variable.forum_id, true);
    },
    onError: (error: HTTPCLIENT_ERROR_TYPE<NonFieldErrorType>) => {
      const message = ErrorMessage.responseError(error);
      toast.error(message);
    },
  });
};

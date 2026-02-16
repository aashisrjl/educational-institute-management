import { create } from 'zustand';
import { ForumCommentsType } from '../types';

type CommentType = {
  forumId: number;
  comments: ForumCommentsType[];
};

type ReplyType = {
  forumId: number;
  comments: ForumCommentsType;
};

type CommentUpdateType = {
  forumId: number;
  commentId: number;
  comments: ForumCommentsType[];
};

type ReplyUpdateType = {
  forumId: number;
  commentId: number;
  replyId: number;
  replies: ForumCommentsType[];
};

type ForumStoreType = {
  forumComments: CommentType[];
  likeCount: { [key: string]: number };
  commentCount: { [key: string]: number };
  addCommentCount: (data: { [key: string]: number }) => void;
  addLikeCount: (data: { [key: string]: number }) => void;
  updateCommentCount: (id: number, isDeleted?: boolean) => void;
  updateLikeCount: (id: number, isRemoved?: boolean) => void;
  addForumComments: (newData: CommentType) => void;
  updateForumComments: (newData: ReplyType) => void;
  updateForumReply: (newData: ReplyType) => void;
  updateComment: (newData: CommentUpdateType) => void;
  updateReply: (newData: ReplyUpdateType) => void;
  resetState: () => void;
  deleteComment: (forumId: number, comment: number) => void;
  deleteReply: (forumId: number, comment: number, id: number) => void;
};

export const useForumStore = create<ForumStoreType>((set) => ({
  forumComments: [],
  commentCount: {},
  likeCount: {},
  addCommentCount: (data: { [key: string]: number }) => {
    set((state) => ({
      commentCount: { ...state.commentCount, ...data },
    }));
  },
  addLikeCount: (data: { [key: string]: number }) => {
    set((state) => ({
      likeCount: { ...state.likeCount, ...data },
    }));
  },
  updateCommentCount: (id: number, isDeleted?: boolean) => {
    set((state) => ({
      commentCount: {
        ...state.commentCount,
        [id]: isDeleted
          ? state.commentCount[id] - 1
          : state.commentCount[id] + 1,
      },
    }));
  },
  updateLikeCount: (id: number, isRemoved?: boolean) => {
    set((state) => ({
      likeCount: {
        ...state.likeCount,
        [id]: isRemoved ? state.likeCount[id] - 1 : state.likeCount[id] + 1,
      },
    }));
  },
  addForumComments: (newData: CommentType) => {
    set((state) => ({
      forumComments: [newData, ...state.forumComments],
    }));
  },
  updateForumComments: (newData: ReplyType) => {
    set((state) => ({
      forumComments: state.forumComments.map((comment) =>
        comment.forumId === newData.forumId
          ? {
              ...comment,
              comments: [newData.comments, ...comment.comments],
            }
          : comment,
      ),
    }));
  },
  updateForumReply: (newData: ReplyType) => {
    set((state) => {
      const updatedForumComments = state.forumComments.map((forumState) => {
        if (forumState.forumId !== newData.forumId) return forumState;
        return {
          ...forumState,
          comments: forumState.comments.map((comment) => {
            if (comment.id !== newData.comments.parent) return comment;
            return {
              ...comment,
              replies: [newData.comments, ...(comment.replies || [])],
            };
          }),
        };
      });
      return { forumComments: updatedForumComments };
    });
  },
  updateReply: (newData: ReplyUpdateType) => {
    set((state) => ({
      forumComments: state.forumComments.map((forumState) =>
        forumState.forumId !== newData.forumId
          ? forumState
          : {
              ...forumState,
              comments: forumState.comments.map((commentState) =>
                commentState.id !== newData.commentId
                  ? commentState
                  : {
                      ...commentState,
                      replies: commentState.replies.map((reply) =>
                        reply.id !== newData.replyId
                          ? reply
                          : { ...reply, ...newData.replies },
                      ),
                    },
              ),
            },
      ),
    }));
  },
  updateComment: (newData: CommentUpdateType) => {
    set((state) => ({
      forumComments: state.forumComments.map((forum) =>
        forum.forumId !== newData.forumId
          ? forum
          : {
              ...forum,
              comments: forum.comments.map((comment) =>
                comment.id !== newData.commentId
                  ? comment
                  : { ...comment, ...newData.comments },
              ),
            },
      ),
    }));
  },
  deleteComment: (forumId: number, commentId: number) => {
    set((state) => ({
      forumComments: state.forumComments.map((forum) =>
        forum.forumId !== forumId
          ? forum
          : {
              ...forum,
              comments: forum.comments.filter(
                (comment) => comment.id !== commentId,
              ),
            },
      ),
    }));
  },
  deleteReply: (forumId: number, commentId: number, id: number) => {
    set((state) => ({
      forumComments: state.forumComments.map((forumState) =>
        forumState.forumId !== forumId
          ? forumState
          : {
              ...forumState,
              comments: forumState.comments.map((commentState) =>
                commentState.id !== commentId
                  ? commentState
                  : {
                      ...commentState,
                      replies: commentState.replies.filter(
                        (reply) => reply.id !== id,
                      ),
                    },
              ),
            },
      ),
    }));
  },
  resetState: () => {
    set(() => ({ forumComments: [], commentCount: {} }));
  },
}));

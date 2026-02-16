import { useForm } from 'react-hook-form';

import { convertToBase64WithFileName } from '@eduPlatform/utility/convertToBase64';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import {
  forumSchema,
  commentSchema,
} from '../../schema/institutionForumSchema';
import { ForumCommentPostType, InstitutionParamsType } from '../../types';
import {
  useAskForumQuestion,
  useCommentForumQuestion,
} from '../query/useInstitutionForum';
import { useParams } from 'react-router-dom';

export const useForumQuestionForm = () => {
  const params = useParams<InstitutionParamsType>();
  const forumQuestionForm = useForm<z.infer<typeof forumSchema>>({
    defaultValues: { question_text: '' },
    resolver: zodResolver(forumSchema),
  });

  const { mutateAsync: addQuestion, isPending: questionPostLoading } =
    useAskForumQuestion();
  const { mutateAsync: postComment, isPending: commentPostLoading } =
    useCommentForumQuestion();

  const onSubmit = async (data: z.infer<typeof forumSchema>) => {
    if (data?.image) {
      const base64Image = await convertToBase64WithFileName(data?.image);
      await addQuestion({
        entity_type: params?.entity_type,
        slug: params?.slug,
        question_text: data?.question_text,
        base_64_image: base64Image?.base64,
        image_name: base64Image?.fileName,
      });
    } else {
      await addQuestion({
        question_text: data?.question_text,
        slug: params?.slug,
        entity_type: params?.entity_type,
      });
    }
    forumQuestionForm.reset({});
  };

  const commentForm = useForm<z.infer<typeof commentSchema>>({
    defaultValues: { text_content: '' },
  });
  const onAddComment = async (data: ForumCommentPostType) => {
    await postComment(data);
    commentForm.reset({});
  };

  const replyForm = useForm<z.infer<typeof commentSchema>>({
    defaultValues: { text_content: '' },
  });
  const onAddReply = async (data: ForumCommentPostType) => {
    await postComment(data);
    replyForm.reset({});
  };
  return {
    forumQuestionForm,
    commentForm,
    replyForm,
    onSubmit,
    onAddComment,
    onAddReply,
    questionPostLoading,
    commentPostLoading,
  };
};

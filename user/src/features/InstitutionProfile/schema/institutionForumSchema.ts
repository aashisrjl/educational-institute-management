import { z } from 'zod';

const forumSchema = z.object({
  question_text: z.string().min(1, 'Question cannot be empty'),
  image: z.any(),
});

const commentSchema = z.object({
  text_content: z.string(),
  comment_image: z.any(),
});

export { forumSchema, commentSchema };

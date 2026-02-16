import * as z from 'zod';

const askQuestionSchema = z.object({
  ask_text: z
    .string()
    .min(1, 'Question is required')
    .regex(
      new RegExp(/^[a-zA-Z0-9,.? ]+$/),
      'Question can contain letters, numbers, "?" , "." and "," only',
    )
    .refine((value) => value.split(' ').length <= 10, {
      message: 'Question cannot contain more than 10 words',
    }),
});
export { askQuestionSchema };

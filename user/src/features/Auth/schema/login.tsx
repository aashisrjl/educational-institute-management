import * as z from 'zod';

const loginSchema = z.object({
  email: z
    .string()
    .email('Email address is invalid')
    .min(1, 'Email address is required'),
  password: z.string().min(1, 'Password is required'),
});

export default loginSchema;

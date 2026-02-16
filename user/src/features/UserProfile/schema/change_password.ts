import * as z from 'zod';

export const changePasswordSchema = z
  .object({
    old_password: z.string().min(8, 'Password should contain 8 characters'),
    new_password: z
      .string()
      .min(8, 'Password should contain 8 characters')
      .regex(
        new RegExp(
          /^(?=.*[/!@#$%^&*_-])(?=.*[0-9])(?=.*[A-Z])[a-zA-Z0-9/@#$%^&*!_-]{8,}$/,
        ),
        'Password must contain one uppercase, one number and one special character',
      ),
    confirm_new_password: z
      .string()
      .min(8, 'Password should contain 8 characters'),
  })
  .refine((schema) => schema.new_password === schema.confirm_new_password, {
    message: 'Password and confirm password should match',
    path: ['confirm_new_password'],
  })
  .refine((schema) => schema.old_password !== schema.new_password, {
    message: 'Old and new password should not match',
    path: ['new_password'],
  });

import * as z from 'zod';

const emailSchema = z.object({
  email: z.string().email('Email address is invalid'),
});

const resetPasswordSchema = z
  .object({
    otp: z.string().min(6, 'PIN should contain 6 digits'),
    email: z.string(),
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
  });

export { resetPasswordSchema, emailSchema };

import * as z from 'zod';
import { format } from 'date-fns';

const registerSchema = z
  .object({
    first_name: z
      .string()
      .min(1, 'First name is required')
      .regex(
        new RegExp(/^[a-zA-Z]+$/),
        'First name can contain alphabets only',
      ),
    middle_name: z
      .string()
      .regex(
        new RegExp(/^[a-zA-Z]*$/),
        'Middle name can contain alphabets only',
      ),
    last_name: z
      .string()
      .min(1, 'Last name is required')
      .regex(new RegExp(/^[a-zA-Z]+$/), 'Last name can contain alphabets only'),
    email: z
      .string()
      .email({ message: 'Email is invalid' })
      .min(1, 'Email address is required'),
    phone_number: z
      .string()
      .min(1, 'Mobile number is required')
      .length(10, 'Mobile number is invalid')
      .regex(new RegExp(/^\d+$/), 'Mobile number can contain number only'),
    dob: z.string().min(1, 'DOB is required'),
    education_level: z.string().min(1, 'Preference is required'),
    address: z
      .string()
      .min(1, 'Address is required')
      .regex(new RegExp(/^[a-zA-Z0-9\s.,#-]+$/), 'Address is invalid'),
    password: z
      .string()
      .min(8, 'Password should contain 8 characters')
      .regex(
        new RegExp(
          /^(?=.*[/!@#$%^&*_-])(?=.*[0-9])(?=.*[A-Z])[a-zA-Z0-9/@#$%^&*!_-]{8,}$/,
        ),
        'Password must contain one uppercase, one number and one special character',
      ),
    confirm_password: z.string().min(8, 'Password should contain 8 characters'),
    gender: z.string().min(1, 'Gender is required'),
    user_education: z.string().min(1, 'Education Level is required'),
    previous_institution: z.string().min(1, 'Previous institution is required'),
  })
  .refine((schema) => schema.password === schema.confirm_password, {
    message: 'Password and confirm password should match',
    path: ['confirm_password'],
  })
  .refine((schema) => schema.dob <= format(new Date(), 'yyyy-MM-dd'), {
    message: 'Date of birth cannot be future date',
    path: ['dob'],
  });

export default registerSchema;

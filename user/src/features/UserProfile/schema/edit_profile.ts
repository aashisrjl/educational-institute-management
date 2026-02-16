import * as z from 'zod';
import { format } from 'date-fns';

const MAX_IMG_SIZE = 2 * 1024 * 1024;

const editProfileSchema = z
  .object({
    profile_picture: z.any().nullable(),
    first_name: z
      .string()
      .regex(new RegExp(/^[a-zA-Z]+$/), 'First name can contain alphabets only')
      .min(1, 'First name is required'),
    middle_name: z
      .string()
      .regex(
        new RegExp(/^([a-zA-Z]*)$/),
        'Middle name can contain alphabets only',
      ),
    last_name: z
      .string()
      .regex(new RegExp(/^[a-zA-Z]+$/), 'Last name can contain alphabets only')
      .min(1, 'Last name is required'),
    email: z
      .string()
      .email('Email address is invalid')
      .min(1, 'Email address is required'),
    phone_number: z
      .string()
      .min(1, 'Mobile number is required')
      .regex(new RegExp(/^[0-9]/), 'Mobile number can contain number only')
      .length(10, 'Mobile number is invalid'),
    dob: z.string().min(1, 'DOB is required'),
    education_level: z.string().min(1, 'Education Level is required'),
    address: z
      .string()
      .min(1, 'Address is required')
      .regex(new RegExp(/^[a-zA-Z0-9\s.,#-]+$/), 'Address is invalid'),
    gender: z.string().min(1, 'Gender is required'),
    user_education: z.string().min(1, 'Prefernces is required'),
    previous_institution: z.string().min(1, 'Previous institution is required'),
  })
  .refine((schema) => schema.dob <= format(new Date(), 'yyyy-MM-dd'), {
    message: 'Date of birth cannot be future date',
    path: ['dob'],
  })
  .refine(
    (schema) =>
      schema.profile_picture instanceof File
        ? schema.profile_picture?.size <= MAX_IMG_SIZE
        : true,
    {
      message: 'Max size of image is 2MB',
      path: ['profile_picture'],
    },
  );

export default editProfileSchema;

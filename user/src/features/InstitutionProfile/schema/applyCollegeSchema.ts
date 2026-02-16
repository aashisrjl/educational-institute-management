import { z } from 'zod';

export const applyCollegeSchema = z.object({
  full_name: z
    .string()
    .min(1, 'Full name is required')
    .regex(new RegExp(/^[a-zA-Z ]+$/), { message: 'Invalid full name' }),
  email: z
    .string()
    .min(1, 'Email address is required')
    .email('Email address is not valid'),
  phone_number: z
    .string()
    .min(1, 'Phone number is required')
    .length(10, 'Phone number is invalid')
    .regex(new RegExp(/^\d+$/), 'Phone number can contain number only'),
  classification_data: z.object({
    id: z.string().min(1),
    name: z.string().min(1),
  }),
  classification_type: z.string().min(1),
  parent_name: z
    .string()
    .min(1, 'Parent name is required')
    .regex(new RegExp(/^[a-zA-Z ]+$/), 'Name is not valid'),
  parent_phone_number: z
    .string()
    .min(1, 'Phone number is required')
    .regex(new RegExp(/^\d+$/), 'Phone number can contain number only')
    .length(10, 'Phone number is invalid'),
});

import * as z from 'zod';

const scholarshipSchema = z.object({
  id: z.number(),
  full_name: z
    .string()
    .min(1, 'Full name is required')
    .regex(new RegExp(/^[a-zA-Z ]+$/), 'Name is not valid'),
  email: z
    .string()
    .min(1, 'Email address is required')
    .email('Email address is not valid'),
  phone_number: z
    .string()
    .min(1, 'Contact number is required')
    .regex(new RegExp(/^[0-9]/), 'Contact number can contain number only')
    .length(10, 'Contact number is invalid'),
  address: z
    .string()
    .min(1, 'Address is required')
    .regex(new RegExp(/^[a-zA-Z0-9\s.,#-]+$/), 'Address is invalid'),
  parent_name: z
    .string()
    .min(1, 'Parent name is required')
    .regex(new RegExp(/^[a-zA-Z ]+$/), 'Name is not valid'),
  parent_contact: z
    .string()
    .min(1, 'Phone number is required')
    .regex(new RegExp(/^[0-9]/), 'Phone number can contain number only')
    .length(10, 'Phone number is invalid'),
});
export { scholarshipSchema };

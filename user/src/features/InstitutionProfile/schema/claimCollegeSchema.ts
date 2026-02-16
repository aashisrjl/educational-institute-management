import { z } from 'zod';

export const claimCollegeSchema = z.object({
  full_name: z
    .string()
    .min(1, 'Full name is required')
    .regex(new RegExp(/^[a-zA-Z ]+$/), { message: 'Invalid full name' }),
  official_email: z
    .string()
    .min(1, 'Email address is required')
    .email('Email address is not valid'),
  mobile_no: z
    .string()
    .min(1, 'Phone number is required')
    .regex(new RegExp(/^[0-9]/), 'Phone number can contain number only')
    .length(10, 'Phone number is invalid'),
  landline_no: z
    .string()
    .min(1, 'Landline is required')
    .regex(new RegExp(/^[0-9]/), 'Landline can contain number only')
    .max(10, 'Landline is invalid'),
  linked_in_url: z
    .string()
    .regex(
      new RegExp(
        /^(http|https):\/\/([w]{3}\.)?linkedin\.com\/(in|pub|public-profile\/(in|pub))\/([a-zA-Z0-9-_]{2,30})\/?|^$/,
      ),
      { message: 'Profile link is invalid' },
    ),
  designation: z.string().min(1, 'Designation is required'),
});

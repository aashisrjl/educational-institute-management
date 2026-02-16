import * as z from 'zod';

const otpSchema = z.object({
  email: z.string(),
  otp: z.string().min(6, 'PIN should contain 6 digits'),
});

export default otpSchema;

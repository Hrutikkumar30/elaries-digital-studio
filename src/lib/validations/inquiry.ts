import { z } from 'zod';

export const COUNTRY_CODES = [
  { code: '+91', label: 'IN (+91)', min: 10, max: 10 },
  { code: '+1', label: 'US/CA (+1)', min: 10, max: 10 },
  { code: '+44', label: 'UK (+44)', min: 10, max: 11 },
  { code: '+971', label: 'UAE (+971)', min: 9, max: 9 },
  { code: '+61', label: 'AU (+61)', min: 9, max: 9 },
  { code: '+65', label: 'SG (+65)', min: 8, max: 8 },
  { code: '+49', label: 'DE (+49)', min: 10, max: 11 },
] as const;

export const inquirySchema = z
  .object({
    full_name: z.string().trim().min(2, 'Full name must be at least 2 characters').max(120),
    email: z.string().trim().email('Please enter a valid email address'),
    country_code: z.string().min(1),
    phone: z.string().trim().regex(/^\d+$/, 'Phone number must contain only digits'),
    company: z.string().trim().max(120).optional().or(z.literal('')),
    project_type: z.string().trim().min(1, 'Please select a project type'),
    budget_range: z.string().trim().max(80).optional().or(z.literal('')),
    project_timeline: z.string().trim().max(80).optional().or(z.literal('')),
    message: z.string().trim().max(5000).optional().or(z.literal('')),
  })
  .superRefine((data, ctx) => {
    const rule = COUNTRY_CODES.find((c) => c.code === data.country_code);
    if (rule) {
      if (data.phone.length < rule.min || data.phone.length > rule.max) {
        const expected = rule.min === rule.max ? `${rule.min}` : `${rule.min}-${rule.max}`;
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['phone'],
          message: `Phone number for ${rule.code} must be ${expected} digits`,
        });
      }
    }
  });

export type InquiryFormValues = z.infer<typeof inquirySchema>;

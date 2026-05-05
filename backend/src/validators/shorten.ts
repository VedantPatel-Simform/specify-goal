import { z } from 'zod';

export const shortenSchema = z.object({
  url: z
    .string()
    .min(1)
    .max(2000)
    .url()
    .refine((v) => v.startsWith('http://') || v.startsWith('https://'), {
      message: 'URL must use http:// or https://',
    }),
  alias: z
    .string()
    .min(3)
    .max(64)
    .regex(/^[A-Za-z0-9_-]+$/)
    .optional(),
});

export type ShortenInput = z.infer<typeof shortenSchema>;

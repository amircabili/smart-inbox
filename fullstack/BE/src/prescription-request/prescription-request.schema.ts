import { z } from 'zod';

export const prescriptionRequestTypeSchema = z.enum(['labReport', 'renewal', 'freeText']);

export const prescriptionRequestSchema = z.object({
  id: z.string().uuid(),
  type: prescriptionRequestTypeSchema,
  senderName: z.string().min(1).max(200),
  timestampIso: z.string().datetime(),
  syncDuration: z.string(),
  message: z.string().min(1).max(5000),
  isRead: z.boolean(),
});

export const getPrescriptionRequestsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});


import { z } from 'zod';

export const prescriptionReplyRequestSchema = z.object({
  requestId: z.string().min(1),
  message: z.string().min(1).max(5000),
});

export type PrescriptionReplyRequest = z.infer<typeof prescriptionReplyRequestSchema>;


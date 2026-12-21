import { z } from 'zod';
import { AttachmentFieldsSchema } from '../models';

export const GetCardAttachmentSchema = z.object({
  /** The Attachment fields to be included in the response. */
  fields: z
    .union([AttachmentFieldsSchema, z.array(AttachmentFieldsSchema), z.string(), z.array(z.string())])
    .optional(),
  /** The ID of the Card */
  id: z.string(),
  /** The ID of the Attachment */
  idAttachment: z.string(),
});

export type GetCardAttachment = z.input<typeof GetCardAttachmentSchema>;

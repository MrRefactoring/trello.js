import { z } from 'zod';
import { apiObject } from '#/core';
import { ImageDescriptorSchema } from '#/models/imageDescriptor';
import { LimitsSchema } from '#/models/limits';

export const AttachmentSchema = apiObject({
  id: z.string(),
  bytes: z.union([z.number(), z.string()]).nullish(),
  date: z.coerce.date().optional(),
  edgeColor: z.string().nullish(),
  idMember: z.string().optional(),
  isUpload: z.boolean().optional(),
  mimeType: z.string().optional(),
  name: z.string().optional(),
  previews: z.array(z.union([ImageDescriptorSchema, z.string()])).optional(),
  url: z.string().optional(),
  pos: z.number().optional(),
  agentType: z.unknown().optional(),
  aiSummary: z.unknown().optional(),
  creationMethod: z.unknown().optional(),
  fileName: z.string().nullish(),
  isMalicious: z.boolean().optional(),
  limits: LimitsSchema.optional(),
  sourceView: z.unknown().optional(),
});

export type Attachment = z.infer<typeof AttachmentSchema>;

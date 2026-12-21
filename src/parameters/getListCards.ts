import { GetCardSchema } from './getCard';
import { z } from 'zod';

export const GetListCardsSchema = z.object({
  fields: GetCardSchema.shape.fields,
  limit: z.number().int().min(0).max(1000).optional(),
  before: z.string().optional(),
  since: z.string().optional(),
  /** The ID of the list */
  id: z.string(),
});

export type GetListCards = z.input<typeof GetListCardsSchema>;

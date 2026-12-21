import { GetCardSchema } from './getCard';
import { z } from 'zod';

export const GetBoardCardsSchema = z.object({
  fields: GetCardSchema.shape.fields,
  limit: z.number().int().min(0).max(1000).optional(),
  before: z.string().optional(),
  since: z.string().optional(),
  id: z.string(),
});

export type GetBoardCards = z.input<typeof GetBoardCardsSchema>;

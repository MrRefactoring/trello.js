import { GetCardSchema } from './getCard';
import { z } from 'zod';
import { openEnum } from '#/core';

export const GetMemberCardsSchema = z.object({
  fields: GetCardSchema.shape.fields,
  limit: z.number().int().min(0).max(1000).optional(),
  before: z.string().optional(),
  since: z.string().optional(),
  /** The ID or username of the member */
  id: z.string(),
  /** One of: `all`, `closed`, `complete`, `incomplete`, `none`, `open`, `visible` */
  filter: openEnum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']).optional(),
});

export type GetMemberCards = z.input<typeof GetMemberCardsSchema>;

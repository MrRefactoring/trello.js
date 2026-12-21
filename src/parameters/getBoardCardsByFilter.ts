import { GetCardSchema } from './getCard';
import { z } from 'zod';
import { openEnum } from '#/core';

export const GetBoardCardsByFilterSchema = z.object({
  fields: GetCardSchema.shape.fields,
  limit: z.number().int().min(0).max(1000).optional(),
  before: z.string().optional(),
  since: z.string().optional(),
  /** ID of the Board */
  id: z.string(),
  /** One of: `all`, `closed`, `complete`, `incomplete`, `none`, `open`, `visible` */
  filter: openEnum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
});

export type GetBoardCardsByFilter = z.input<typeof GetBoardCardsByFilterSchema>;

import { z } from 'zod';

export const ArchiveListSchema = z
  .object({
    /** The ID of the list */
    id: z.string(),
    /** Set to true to close (archive) the list */
    closed: z.boolean().optional(),
    /** @deprecated Use closed. */
    value: z.union([z.boolean(), z.string()]).optional(),
  })
  .refine(p => !(p.value !== undefined && p.closed !== undefined), 'Use either closed or value');

type Input = z.input<typeof ArchiveListSchema>;
export type ArchiveList = Omit<Input, 'value' | 'closed'> &
  (
    | { closed: NonNullable<Input['closed']>; value?: never }
    | { closed?: never; /** @deprecated Use closed. */ value?: NonNullable<Input['value']> }
  );

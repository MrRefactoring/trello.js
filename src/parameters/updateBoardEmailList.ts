import { z } from 'zod';

export const UpdateBoardEmailListSchema = z
  .object({
    /** The id of the board to update */
    id: z.string(),
    /** The id of an email list. */
    idList: z.string().optional(),
    /** @deprecated Use idList. */
    value: z.string().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.idList !== undefined), 'Use either idList or value');

type Input = z.input<typeof UpdateBoardEmailListSchema>;
export type UpdateBoardEmailList = Omit<Input, 'value' | 'idList'> &
  (
    | { idList: NonNullable<Input['idList']>; value?: never }
    | { idList?: never; /** @deprecated Use idList. */ value: NonNullable<Input['value']> }
  );

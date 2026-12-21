import { z } from 'zod';

export const AddBoardTagSchema = z
  .object({
    /** The id of the board to update */
    id: z.string(),
    /** The id of a tag from the organization to which this board belongs. */
    idTag: z.string().optional(),
    /** @deprecated Use idTag. */
    value: z.string().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.idTag !== undefined), 'Use either idTag or value');

type Input = z.input<typeof AddBoardTagSchema>;
export type AddBoardTag = Omit<Input, 'value' | 'idTag'> &
  (
    | { idTag: NonNullable<Input['idTag']>; value?: never }
    | { idTag?: never; /** @deprecated Use idTag. */ value: NonNullable<Input['value']> }
  );

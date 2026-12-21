import { z } from 'zod';

export const MoveListToBoardSchema = z
  .object({
    /** The ID of the list */
    id: z.string(),
    /** The ID of the board to move the list to */
    idBoard: z.string().optional(),
    /** @deprecated Use idBoard. */
    value: z.string().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.idBoard !== undefined), 'Use either idBoard or value');

type Input = z.input<typeof MoveListToBoardSchema>;
export type MoveListToBoard = Omit<Input, 'value' | 'idBoard'> &
  (
    | { idBoard: NonNullable<Input['idBoard']>; value?: never }
    | { idBoard?: never; /** @deprecated Use idBoard. */ value: NonNullable<Input['value']> }
  );

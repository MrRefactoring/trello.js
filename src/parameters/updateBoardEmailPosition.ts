import { z } from 'zod';
import { openEnum } from '#/core';

export const UpdateBoardEmailPositionSchema = z
  .object({
    /** The id of the board to update */
    id: z.string(),
    /** Valid values: bottom, top. Determines the position of the email address. */
    position: openEnum(['bottom', 'top']).optional(),
    /** @deprecated Use position. */
    value: openEnum(['bottom', 'top']).optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.position !== undefined), 'Use either position or value');

type Input = z.input<typeof UpdateBoardEmailPositionSchema>;
export type UpdateBoardEmailPosition = Omit<Input, 'value' | 'position'> &
  (
    | { position: NonNullable<Input['position']>; value?: never }
    | { position?: never; /** @deprecated Use position. */ value: NonNullable<Input['value']> }
  );

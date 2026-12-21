import { z } from 'zod';

export const AddCardLabelSchema = z
  .object({
    /** The ID of the Card */
    id: z.string(),
    /** The ID of the label to add */
    idLabel: z.string().optional(),
    /** @deprecated Use idLabel. */
    value: z.string().optional(),
  })
  .refine(p => !(p.value !== undefined && p.idLabel !== undefined), 'Use either idLabel or value');

type Input = z.input<typeof AddCardLabelSchema>;
export type AddCardLabel = Omit<Input, 'value' | 'idLabel'> &
  (
    | { idLabel: NonNullable<Input['idLabel']>; value?: never }
    | { idLabel?: never; /** @deprecated Use idLabel. */ value?: NonNullable<Input['value']> }
  );

import { z } from 'zod';

export const UpdateActionTextSchema = z
  .object({
    /** The ID of the action to update */
    id: z.string(),
    /** The new text for the comment */
    text: z.string().optional(),
    /** @deprecated Use text. */
    value: z.string().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.text !== undefined), 'Use either text or value');

type Input = z.input<typeof UpdateActionTextSchema>;
export type UpdateActionText = Omit<Input, 'value' | 'text'> &
  (
    | { text: NonNullable<Input['text']>; value?: never }
    | { text?: never; /** @deprecated Use text. */ value: NonNullable<Input['value']> }
  );

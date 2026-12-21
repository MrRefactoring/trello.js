import { z } from 'zod';

export const DismissMemberOneTimeMessageSchema = z
  .object({
    /** The ID or username of the member */
    id: z.string(),
    /** The message to dismiss */
    message: z.string().optional(),
    /** @deprecated Use message. */
    value: z.string().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.message !== undefined), 'Use either message or value');

type Input = z.input<typeof DismissMemberOneTimeMessageSchema>;
export type DismissMemberOneTimeMessage = Omit<Input, 'value' | 'message'> &
  (
    | { message: NonNullable<Input['message']>; value?: never }
    | { message?: never; /** @deprecated Use message. */ value: NonNullable<Input['value']> }
  );

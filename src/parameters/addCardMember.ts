import { z } from 'zod';

export const AddCardMemberSchema = z
  .object({
    /** The ID of the Card */
    id: z.string(),
    /** The ID of the Member to add to the card */
    idMember: z.string().optional(),
    /** @deprecated Use idMember. */
    value: z.string().optional(),
  })
  .refine(p => !(p.value !== undefined && p.idMember !== undefined), 'Use either idMember or value');

type Input = z.input<typeof AddCardMemberSchema>;
export type AddCardMember = Omit<Input, 'value' | 'idMember'> &
  (
    | { idMember: NonNullable<Input['idMember']>; value?: never }
    | { idMember?: never; /** @deprecated Use idMember. */ value?: NonNullable<Input['value']> }
  );

import { z } from 'zod';

export const VoteOnCardSchema = z
  .object({
    /** The ID of the member to vote 'yes' on the card */
    idMember: z.string().optional(),
    /** @deprecated Use idMember. */
    value: z.string().optional(),
    /** The ID of the Card */
    id: z.string(),
  })
  .refine(p => (p.value !== undefined) !== (p.idMember !== undefined), 'Use either idMember or value');

type Input = z.input<typeof VoteOnCardSchema>;
export type VoteOnCard = Omit<Input, 'value' | 'idMember'> &
  (
    | { idMember: NonNullable<Input['idMember']>; value?: never }
    | { idMember?: never; /** @deprecated Use idMember. */ value: NonNullable<Input['value']> }
  );

import { z } from 'zod';

export const DeactivateOrganizationMemberSchema = z
  .object({
    /** The ID or name of the organization */
    id: z.string(),
    /** The ID or username of the member to update */
    idMember: z.union([z.string(), z.string()]),
    deactivated: z.boolean().optional(),
    /** @deprecated Use deactivated. */
    value: z.boolean().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.deactivated !== undefined), 'Use either deactivated or value');

type Input = z.input<typeof DeactivateOrganizationMemberSchema>;
export type DeactivateOrganizationMember = Omit<Input, 'value' | 'deactivated'> &
  (
    | { deactivated: NonNullable<Input['deactivated']>; value?: never }
    | { deactivated?: never; /** @deprecated Use deactivated. */ value: NonNullable<Input['value']> }
  );

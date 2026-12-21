import { z } from 'zod';

export const UpdateEnterpriseMemberLicensedSchema = z
  .object({
    /** ID of the Enterprise. */
    id: z.string(),
    /** The ID of the Member */
    idMember: z.string(),
    /** Boolean value to determine whether the user should be given an Enterprise license (true) or not (false). */
    licensed: z.boolean().optional(),
    /** @deprecated Use licensed. */
    value: z.boolean().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.licensed !== undefined), 'Use either licensed or value');

type Input = z.input<typeof UpdateEnterpriseMemberLicensedSchema>;
export type UpdateEnterpriseMemberLicensed = Omit<Input, 'value' | 'licensed'> &
  (
    | { licensed: NonNullable<Input['licensed']>; value?: never }
    | { licensed?: never; /** @deprecated Use licensed. */ value: NonNullable<Input['value']> }
  );

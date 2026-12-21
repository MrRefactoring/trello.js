import { z } from 'zod';

export const UpdateBoardShowSidebarMembersSchema = z
  .object({
    /** The id of the board to update */
    id: z.string(),
    /** Determines whether to show members of the board in the sidebar. */
    visible: z.boolean().optional(),
    /** @deprecated Use visible. */
    value: z.boolean().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.visible !== undefined), 'Use either visible or value');

type Input = z.input<typeof UpdateBoardShowSidebarMembersSchema>;
export type UpdateBoardShowSidebarMembers = Omit<Input, 'value' | 'visible'> &
  (
    | { visible: NonNullable<Input['visible']>; value?: never }
    | { visible?: never; /** @deprecated Use visible. */ value: NonNullable<Input['value']> }
  );

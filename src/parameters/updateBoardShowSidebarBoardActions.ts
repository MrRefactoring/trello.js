import { z } from 'zod';

export const UpdateBoardShowSidebarBoardActionsSchema = z
  .object({
    /** The id of the board to update */
    id: z.string(),
    /** Determines whether to show the sidebar board actions. */
    visible: z.boolean().optional(),
    /** @deprecated Use visible. */
    value: z.boolean().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.visible !== undefined), 'Use either visible or value');

type Input = z.input<typeof UpdateBoardShowSidebarBoardActionsSchema>;
export type UpdateBoardShowSidebarBoardActions = Omit<Input, 'value' | 'visible'> &
  (
    | { visible: NonNullable<Input['visible']>; value?: never }
    | { visible?: never; /** @deprecated Use visible. */ value: NonNullable<Input['value']> }
  );

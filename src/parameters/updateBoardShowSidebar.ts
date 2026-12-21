import { z } from 'zod';

export const UpdateBoardShowSidebarSchema = z
  .object({
    /** The id of the board to update */
    id: z.string(),
    /** Determines whether to show the side bar. */
    visible: z.boolean().optional(),
    /** @deprecated Use visible. */
    value: z.boolean().optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.visible !== undefined), 'Use either visible or value');

type Input = z.input<typeof UpdateBoardShowSidebarSchema>;
export type UpdateBoardShowSidebar = Omit<Input, 'value' | 'visible'> &
  (
    | { visible: NonNullable<Input['visible']>; value?: never }
    | { visible?: never; /** @deprecated Use visible. */ value: NonNullable<Input['value']> }
  );

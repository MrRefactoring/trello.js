import { z } from 'zod';

export const UpdateNotificationUnreadStatusSchema = z
  .object({
    /** The ID of the notification */
    id: z.string(),
    unread: z.boolean().optional(),
    /** @deprecated Use unread. */
    value: z.union([z.boolean(), z.string()]).optional(),
  })
  .refine(p => !(p.value !== undefined && p.unread !== undefined), 'Use either unread or value');

type Input = z.input<typeof UpdateNotificationUnreadStatusSchema>;
export type UpdateNotificationUnreadStatus = Omit<Input, 'value' | 'unread'> &
  (
    | { unread: NonNullable<Input['unread']>; value?: never }
    | { unread?: never; /** @deprecated Use unread. */ value?: NonNullable<Input['value']> }
  );

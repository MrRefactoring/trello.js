import { z } from 'zod';
import { openEnum } from '#/core';

export const DeactivateEnterpriseMemberSchema = z
  .object({
    /** ID of the enterprise to retrieve. */
    id: z.string(),
    /** ID of the Member to deactive. */
    idMember: z.string(),
    /** Determines whether the user is deactivated or not. */
    deactivated: z.boolean().optional(),
    /** @deprecated Use deactivated. */
    value: z.boolean().optional(),
    /** A comma separated list of any valid values that the [nested member field resource]() accepts. */
    fields: z
      .union([
        openEnum([
          'id',
          'activityBlocked',
          'avatarHash',
          'avatarUrl',
          'bio',
          'bioData',
          'confirmed',
          'fullName',
          'idEnterprise',
          'idMemberReferrer',
          'idPremOrgsAdmin',
          'initials',
          'memberType',
          'nonPublic',
          'nonPublicAvailable',
          'products',
          'status',
          'url',
          'username',
          'idBoards',
          'idOrganizations',
        ]),
        z.array(
          openEnum([
            'id',
            'activityBlocked',
            'avatarHash',
            'avatarUrl',
            'bio',
            'bioData',
            'confirmed',
            'fullName',
            'idEnterprise',
            'idMemberReferrer',
            'idPremOrgsAdmin',
            'initials',
            'memberType',
            'nonPublic',
            'nonPublicAvailable',
            'products',
            'status',
            'url',
            'username',
            'idBoards',
            'idOrganizations',
          ]),
        ),
      ])
      .optional(),
    /**
     * Any valid value that the [nested organization
     * resource](https://developer.atlassian.com/cloud/trello/guides/rest-api/nested-resources/) accepts.
     */
    organizationFields: z
      .union([
        openEnum([
          'id',
          'billableMemberCount',
          'desc',
          'descData',
          'displayName',
          'idBoards',
          'invitations',
          'invited',
          'logoHash',
          'memberships',
          'name',
          'powerUps',
          'prefs',
          'premiumFeatures',
          'products',
          'url',
          'website',
        ]),
        z.array(
          openEnum([
            'id',
            'billableMemberCount',
            'desc',
            'descData',
            'displayName',
            'idBoards',
            'invitations',
            'invited',
            'logoHash',
            'memberships',
            'name',
            'powerUps',
            'prefs',
            'premiumFeatures',
            'products',
            'url',
            'website',
          ]),
        ),
      ])
      .optional(),
    /**
     * Any valid value that the [nested board
     * resource](https://developer.atlassian.com/cloud/trello/guides/rest-api/nested-resources/) accepts.
     */
    boardFields: z
      .union([
        openEnum([
          'id',
          'name',
          'desc',
          'descData',
          'closed',
          'idMemberCreator',
          'idOrganization',
          'pinned',
          'url',
          'shortUrl',
          'prefs',
          'labelNames',
          'starred',
          'limits',
          'memberships',
          'enterpriseOwned',
        ]),
        z.array(
          openEnum([
            'id',
            'name',
            'desc',
            'descData',
            'closed',
            'idMemberCreator',
            'idOrganization',
            'pinned',
            'url',
            'shortUrl',
            'prefs',
            'labelNames',
            'starred',
            'limits',
            'memberships',
            'enterpriseOwned',
          ]),
        ),
      ])
      .optional(),
  })
  .refine(p => (p.value !== undefined) !== (p.deactivated !== undefined), 'Use either deactivated or value');

type Input = z.input<typeof DeactivateEnterpriseMemberSchema>;
export type DeactivateEnterpriseMember = Omit<Input, 'value' | 'deactivated'> &
  (
    | { deactivated: NonNullable<Input['deactivated']>; value?: never }
    | { deactivated?: never; /** @deprecated Use deactivated. */ value: NonNullable<Input['value']> }
  );

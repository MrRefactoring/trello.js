import type { Collection } from '#/core/collection';
import { aliasValue } from '#/core/aliasValue';
import type { Selected } from '#/core/selection';
import { collection, indexed } from '#/core/collection';
import { EnterpriseSchema, type Enterprise } from '#/models/enterprise';
import { EnterpriseAuditLogSchema, type EnterpriseAuditLog } from '#/models/enterpriseAuditLog';
import { EnterpriseAdminSchema, type EnterpriseAdmin } from '#/models/enterpriseAdmin';
import { GetEnterpriseSignUpUrlSchema, type GetEnterpriseSignUpUrl } from '#/models/getEnterpriseSignUpUrl';
import { MembershipSchema, type Membership } from '#/models/membership';
import { MemberSchema, type Member } from '#/models/member';
import { TransferrableOrganizationSchema, type TransferrableOrganization } from '#/models/transferrableOrganization';
import { ClaimableOrganizationsSchema, type ClaimableOrganizations } from '#/models/claimableOrganizations';
import { PendingOrganizationsSchema, type PendingOrganizations } from '#/models/pendingOrganizations';
import { APITokenSchema, type APIToken } from '#/models/apiToken';
import { OrganizationSchema, type Organization } from '#/models/organization';
import type { GetEnterprise } from '#/parameters/getEnterprise';
import type { GetEnterpriseAuditLog } from '#/parameters/getEnterpriseAuditLog';
import type { GetEnterpriseAdmins } from '#/parameters/getEnterpriseAdmins';
import type { GetEnterpriseSignUpUrl as GetEnterpriseSignUpUrlParameters } from '#/parameters/getEnterpriseSignUpUrl';
import type { GetUser } from '#/parameters/getUser';
import type { GetEnterpriseMembers } from '#/parameters/getEnterpriseMembers';
import type { GetEnterpriseMember } from '#/parameters/getEnterpriseMember';
import type { GetEnterpriseTransferrableOrganization } from '#/parameters/getEnterpriseTransferrableOrganization';
import type { GetEnterpriseBulkTransferrableOrganizations } from '#/parameters/getEnterpriseBulkTransferrableOrganizations';
import type { UpdateEnterpriseJoinRequests } from '#/parameters/updateEnterpriseJoinRequests';
import type { GetEnterpriseClaimableOrganizations } from '#/parameters/getEnterpriseClaimableOrganizations';
import type { GetEnterprisePendingOrganizations } from '#/parameters/getEnterprisePendingOrganizations';
import type { CreateEnterpriseToken } from '#/parameters/createEnterpriseToken';
import type { GetEnterpriseOrganizations } from '#/parameters/getEnterpriseOrganizations';
import type { AddEnterpriseOrganization } from '#/parameters/addEnterpriseOrganization';
import type { UpdateEnterpriseMemberLicensed } from '#/parameters/updateEnterpriseMemberLicensed';
import type { DeactivateEnterpriseMember } from '#/parameters/deactivateEnterpriseMember';
import type { AddEnterpriseAdmin } from '#/parameters/addEnterpriseAdmin';
import type { RemoveEnterpriseAdmin } from '#/parameters/removeEnterpriseAdmin';
import type { RemoveEnterpriseOrganization } from '#/parameters/removeEnterpriseOrganization';
import type { GetEnterpriseBulkOrganizations } from '#/parameters/getEnterpriseBulkOrganizations';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Get an enterprise by its ID. */
export function getEnterprise<const P extends GetEnterprise>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Enterprise, P>> {
  const config: SendRequestOptions<Enterprise> = {
    url: `/enterprises/${parameters.id}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      members: parameters.members,
      member_fields: parameters.memberFields,
      member_filter: parameters.memberFilter,
      member_sort: parameters.memberSort,
      member_sortBy: parameters.memberSortBy,
      member_sortOrder: parameters.memberSortOrder,
      member_startIndex: parameters.memberStartIndex,
      member_count: parameters.memberCount,
      organizations: parameters.organizations,
      organization_fields: parameters.organizationFields,
      organization_paid_accounts: parameters.organizationPaidAccounts,
      organization_memberships: parameters.organizationMemberships,
    },
    schema: EnterpriseSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Enterprise, P>>;
}

/**
 * Returns an array of Actions related to the Enterprise object. Used for populating data sent to Google Sheets from an
 * Enterprise's audit log page: https://trello.com/e/{enterprise_name}/admin/auditlog. An Enterprise admin token is
 * required for this route.
 *
 * NOTE: For enterprises that have opted in to user management via AdminHub, the auditlog will will contain actions
 * taken in AdminHub, but may not contain the source for those actions.
 */
export function getEnterpriseAuditLog(
  client: Client,
  parameters: GetEnterpriseAuditLog,
  options?: RequestOptions,
): Collection<EnterpriseAuditLog> {
  const config: SendRequestOptions<EnterpriseAuditLog[]> = {
    url: `/enterprises/${parameters.id}/auditlog`,
    method: 'GET',
    schema: z.array(EnterpriseAuditLogSchema),
    signal: options?.signal,
  };

  return collection<EnterpriseAuditLog>(
    client.sendRequest(config) as Promise<EnterpriseAuditLog[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get an enterprise's admin members. */
export function getEnterpriseAdmins<const P extends GetEnterpriseAdmins>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<EnterpriseAdmin, P>> {
  const config: SendRequestOptions<EnterpriseAdmin> = {
    url: `/enterprises/${parameters.id}/admins`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: EnterpriseAdminSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<EnterpriseAdmin, P>>;
}

/** Get the signup URL for an enterprise. */
export async function getEnterpriseSignUpUrl(
  client: Client,
  parameters: GetEnterpriseSignUpUrlParameters,
  options?: RequestOptions,
): Promise<GetEnterpriseSignUpUrl> {
  const config: SendRequestOptions<GetEnterpriseSignUpUrl> = {
    url: `/enterprises/${parameters.id}/signupUrl`,
    method: 'GET',
    searchParams: {
      authenticate: parameters.authenticate,
      confirmationAccepted: parameters.confirmationAccepted,
      returnUrl: parameters.returnUrl,
      tosAccepted: parameters.tosAccepted,
    },
    schema: GetEnterpriseSignUpUrlSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get an enterprise's users. You can choose to retrieve licensed members, board guests, etc. The response is paginated
 * and will return 100 users at a time.
 */
export function getUser(client: Client, parameters: GetUser, options?: RequestOptions): Collection<Membership> {
  const config: SendRequestOptions<Membership[]> = {
    url: `/enterprises/${parameters.id}/members/query`,
    method: 'GET',
    searchParams: {
      licensed: parameters.licensed,
      deactivated: parameters.deactivated,
      collaborator: parameters.collaborator,
      managed: parameters.managed,
      admin: parameters.admin,
      activeSince: parameters.activeSince,
      inactiveSince: parameters.inactiveSince,
      search: parameters.search,
      cursor: parameters.cursor,
    },
    schema: z.array(MembershipSchema),
    signal: options?.signal,
  };

  return collection<Membership>(
    client.sendRequest(config) as Promise<Membership[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get the members of an enterprise. */
export function getEnterpriseMembers<const P extends GetEnterpriseMembers>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Member, P>> {
  const config: SendRequestOptions<Member[]> = {
    url: `/enterprises/${parameters.id}/members`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      filter: parameters.filter,
      sort: parameters.sort,
      sortBy: parameters.sortBy,
      sortOrder: parameters.sortOrder,
      startIndex: parameters.startIndex,
      count: parameters.count,
      organization_fields: parameters.organizationFields,
      board_fields: parameters.boardFields,
    },
    schema: z.array(MemberSchema),
    signal: options?.signal,
  };

  return indexed<Selected<Member, P>>(
    client.sendRequest(config) as Promise<Selected<Member, P>[]>,
    parameters.startIndex ?? 0,
    startIndex =>
      client.sendRequest({ ...config, searchParams: { ...config.searchParams, startIndex } }) as Promise<
        Selected<Member, P>[]
      >,
    options?.signal,
  );
}

/** Get a specific member of an enterprise by ID. */
export function getEnterpriseMember<const P extends GetEnterpriseMember>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Member, P>> {
  const config: SendRequestOptions<Member> = {
    url: `/enterprises/${parameters.id}/members/${parameters.idMember}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      organization_fields: parameters.organizationFields,
      board_fields: parameters.boardFields,
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Member, P>>;
}

/** Get whether an organization can be transferred to an enterprise. */
export async function getEnterpriseTransferrableOrganization(
  client: Client,
  parameters: GetEnterpriseTransferrableOrganization,
  options?: RequestOptions,
): Promise<TransferrableOrganization> {
  const config: SendRequestOptions<TransferrableOrganization> = {
    url: `/enterprises/${parameters.id}/transferrable/organization/${parameters.idOrganization}`,
    method: 'GET',
    schema: TransferrableOrganizationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a list of organizations that can be transferred to an enterprise when given a bulk list of organizations. */
export function getEnterpriseBulkTransferrableOrganizations(
  client: Client,
  parameters: GetEnterpriseBulkTransferrableOrganizations,
  options?: RequestOptions,
): Collection<TransferrableOrganization> {
  const config: SendRequestOptions<TransferrableOrganization[]> = {
    url: `/enterprises/${parameters.id}/transferrable/bulk/${parameters.idOrganizations}`,
    method: 'GET',
    schema: z.array(TransferrableOrganizationSchema),
    signal: options?.signal,
  };

  return collection<TransferrableOrganization>(
    client.sendRequest(config) as Promise<TransferrableOrganization[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Decline enterpriseJoinRequests from one organization or bulk amount of organizations */
export async function updateEnterpriseJoinRequests(
  client: Client,
  parameters: UpdateEnterpriseJoinRequests,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/enterprises/${parameters.id}/enterpriseJoinRequest/bulk`,
    method: 'PUT',
    searchParams: {
      idOrganizations: parameters.idOrganizations,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get the Workspaces that are claimable by the enterprise by ID. Can optionally query for workspaces based on
 * activeness/ inactiveness.
 */
export function getEnterpriseClaimableOrganizations(
  client: Client,
  parameters: GetEnterpriseClaimableOrganizations,
  options?: RequestOptions,
): Collection<NonNullable<ClaimableOrganizations['organizations']>[number], ClaimableOrganizations> {
  const config: SendRequestOptions<ClaimableOrganizations> = {
    url: `/enterprises/${parameters.id}/claimableOrganizations`,
    method: 'GET',
    searchParams: {
      limit: parameters.limit,
      cursor: parameters.cursor,
      name: parameters.name,
      activeSince: parameters.activeSince,
      inactiveSince: parameters.inactiveSince,
    },
    schema: ClaimableOrganizationsSchema,
    signal: options?.signal,
  };

  return collection(
    client.sendRequest(config) as Promise<ClaimableOrganizations>,
    page =>
      page.cursor
        ? client.sendRequest({ ...config, searchParams: { ...config.searchParams, cursor: page.cursor } })
        : undefined,
    page => page.organizations ?? [],
    options?.signal,
  );
}

/** Get the Workspaces that are pending for the enterprise by ID. */
export function getEnterprisePendingOrganizations(
  client: Client,
  parameters: GetEnterprisePendingOrganizations,
  options?: RequestOptions,
): Collection<PendingOrganizations> {
  const config: SendRequestOptions<PendingOrganizations[]> = {
    url: `/enterprises/${parameters.id}/pendingOrganizations`,
    method: 'GET',
    searchParams: {
      activeSince: parameters.activeSince,
      inactiveSince: parameters.inactiveSince,
    },
    schema: z.array(PendingOrganizationsSchema),
    signal: options?.signal,
  };

  return collection<PendingOrganizations>(
    client.sendRequest(config) as Promise<PendingOrganizations[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Create an auth Token for an Enterprise. */
export async function createEnterpriseToken(
  client: Client,
  parameters: CreateEnterpriseToken,
  options?: RequestOptions,
): Promise<APIToken> {
  const config: SendRequestOptions<APIToken> = {
    url: `/enterprises/${parameters.id}/tokens`,
    method: 'POST',
    searchParams: {
      expiration: parameters.expiration,
    },
    schema: APITokenSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the organizations of an enterprise. */
export function getEnterpriseOrganizations<const P extends GetEnterpriseOrganizations>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Organization, P>> {
  const config: SendRequestOptions<Organization[]> = {
    url: `/enterprises/${parameters.id}/organizations`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      filter: parameters.filter,
      startIndex: parameters.startIndex,
      count: parameters.count,
    },
    schema: z.array(OrganizationSchema),
    signal: options?.signal,
  };

  return indexed<Selected<Organization, P>>(
    client.sendRequest(config) as Promise<Selected<Organization, P>[]>,
    parameters.startIndex ?? 1,
    startIndex =>
      client.sendRequest({ ...config, searchParams: { ...config.searchParams, startIndex } }) as Promise<
        Selected<Organization, P>[]
      >,
    options?.signal,
  );
}

/**
 * Transfer an organization to an enterprise.
 *
 * NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in the
 * organization being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it
 * does not indicate successful addition to the enterprise.
 */
export async function addEnterpriseOrganization(
  client: Client,
  parameters: AddEnterpriseOrganization,
  options?: RequestOptions,
): Promise<Organization[]> {
  const config: SendRequestOptions<Organization[]> = {
    url: `/enterprises/${parameters.id}/organizations`,
    method: 'PUT',
    searchParams: {
      idOrganization: parameters.idOrganization,
    },
    schema: z.array(OrganizationSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This endpoint is used to update whether the provided Member should use one of the Enterprise's available licenses or
 * not. Revoking a license will deactivate a Member of an Enterprise.
 *
 * NOTE: Revoking of licenses is not possible for enterprises that have opted in to user management via AdminHub.
 */
export async function updateEnterpriseMemberLicensed(
  client: Client,
  parameters: UpdateEnterpriseMemberLicensed,
  options?: RequestOptions,
): Promise<Member> {
  const config: SendRequestOptions<Member> = {
    url: `/enterprises/${parameters.id}/members/${parameters.idMember}/licensed`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'licensed'),
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Deactivate a Member of an Enterprise.
 *
 * NOTE: Deactivation is not possible for enterprises that have opted in to user management via AdminHub.
 */
export async function deactivateEnterpriseMember(
  client: Client,
  parameters: DeactivateEnterpriseMember,
  options?: RequestOptions,
): Promise<Member> {
  const config: SendRequestOptions<Member> = {
    url: `/enterprises/${parameters.id}/members/${parameters.idMember}/deactivated`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'deactivated'),
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
      organization_fields: Array.isArray(parameters.organizationFields)
        ? parameters.organizationFields.join(',')
        : parameters.organizationFields,
      board_fields: parameters.boardFields,
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Make Member an admin of Enterprise.
 *
 * NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.
 */
export async function addEnterpriseAdmin(
  client: Client,
  parameters: AddEnterpriseAdmin,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/enterprises/${parameters.id}/admins/${parameters.idMember}`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Remove a member as admin from an enterprise.
 *
 * NOTE: This endpoint is not available to enterprises that have opted in to user management via AdminHub.
 */
export async function removeEnterpriseAdmin(
  client: Client,
  parameters: RemoveEnterpriseAdmin,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/enterprises/${parameters.id}/admins/${parameters.idMember}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Remove an organization from an enterprise. */
export async function removeEnterpriseOrganization(
  client: Client,
  parameters: RemoveEnterpriseOrganization,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/enterprises/${parameters.id}/organizations/${parameters.idOrg}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Accept an array of organizations to an enterprise.
 *
 * NOTE: For enterprises that have opted in to user management via AdminHub, this endpoint will result in organizations
 * being added to the enterprise asynchronously. A 200 response only indicates receipt of the request, it does not
 * indicate successful addition to the enterprise.
 */
export function getEnterpriseBulkOrganizations(
  client: Client,
  parameters: GetEnterpriseBulkOrganizations,
  options?: RequestOptions,
): Collection<Organization> {
  const config: SendRequestOptions<Organization[]> = {
    url: `/enterprises/${parameters.id}/organizations/bulk/${parameters.idOrganizations}`,
    method: 'GET',
    schema: z.array(OrganizationSchema),
    signal: options?.signal,
  };

  return collection<Organization>(
    client.sendRequest(config) as Promise<Organization[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

export function activateEnterpriseMember(
  client: Client,
  parameters: { id: string; idMember: string },
  options?: RequestOptions,
) {
  return deactivateEnterpriseMember(client, { ...parameters, deactivated: false }, options);
}

export function licenseEnterpriseMember(
  client: Client,
  parameters: { id: string; idMember: string },
  options?: RequestOptions,
) {
  return updateEnterpriseMemberLicensed(client, { ...parameters, licensed: true }, options);
}

export function unlicenseEnterpriseMember(
  client: Client,
  parameters: { id: string; idMember: string },
  options?: RequestOptions,
) {
  return updateEnterpriseMemberLicensed(client, { ...parameters, licensed: false }, options);
}

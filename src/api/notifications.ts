import { aliasValue } from '#/core/aliasValue';
import type { Selected } from '#/core/selection';
import { NotificationSchema, type Notification } from '#/models/notification';
import { FieldValueSchema, type FieldValue } from '#/models/fieldValue';
import { BoardSchema, type Board } from '#/models/board';
import { CardSchema, type Card } from '#/models/card';
import { TrelloListSchema, type TrelloList } from '#/models/trelloList';
import { MemberSchema, type Member } from '#/models/member';
import { OrganizationSchema, type Organization } from '#/models/organization';
import type { GetNotification } from '#/parameters/getNotification';
import type { UpdateNotification } from '#/parameters/updateNotification';
import type { GetNotificationField } from '#/parameters/getNotificationField';
import type { MarkAllNotificationsRead } from '#/parameters/markAllNotificationsRead';
import type { UpdateNotificationUnreadStatus } from '#/parameters/updateNotificationUnreadStatus';
import type { GetNotificationBoard } from '#/parameters/getNotificationBoard';
import type { GetNotificationCard } from '#/parameters/getNotificationCard';
import type { GetNotificationList } from '#/parameters/getNotificationList';
import type { GetNotificationMember } from '#/parameters/getNotificationMember';
import type { GetNotificationCreator } from '#/parameters/getNotificationCreator';
import type { GetNotificationOrganization } from '#/parameters/getNotificationOrganization';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import type { z } from 'zod';

export function getNotification<const P extends GetNotification>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Notification, P>> {
  const config: SendRequestOptions<Notification> = {
    url: `/notifications/${parameters.id}`,
    method: 'GET',
    searchParams: {
      board: parameters.board,
      board_fields: Array.isArray(parameters.boardFields) ? parameters.boardFields.join(',') : parameters.boardFields,
      card: parameters.card,
      card_fields: Array.isArray(parameters.cardFields) ? parameters.cardFields.join(',') : parameters.cardFields,
      display: parameters.display,
      entities: parameters.entities,
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
      list: parameters.list,
      member: parameters.member,
      member_fields: Array.isArray(parameters.memberFields)
        ? parameters.memberFields.join(',')
        : parameters.memberFields,
      memberCreator: parameters.memberCreator,
      memberCreator_fields: parameters.memberCreatorFields,
      organization: parameters.organization,
      organization_fields: parameters.organizationFields,
    },
    schema: NotificationSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Notification, P>>;
}

/** Update the read status of a notification */
export async function updateNotification(
  client: Client,
  parameters: UpdateNotification,
  options?: RequestOptions,
): Promise<Notification> {
  const config: SendRequestOptions<Notification> = {
    url: `/notifications/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      unread: parameters.unread,
    },
    schema: NotificationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific property of a notification */
export async function getNotificationField<T = unknown>(
  client: Client,
  parameters: GetNotificationField,
  options?: RequestOptions,
): Promise<FieldValue<T>> {
  const config: SendRequestOptions<FieldValue<T>> = {
    url: `/notifications/${parameters.id}/${parameters.field}`,
    method: 'GET',
    schema: FieldValueSchema as z.ZodType<FieldValue<T>>,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Mark all notifications as read */
export async function markAllNotificationsRead(
  client: Client,
  parameters: MarkAllNotificationsRead,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/notifications/all/read',
    method: 'POST',
    searchParams: {
      read: parameters.read,
      ids: Array.isArray(parameters.ids) ? parameters.ids.join(',') : parameters.ids,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update Notification's read status */
export async function updateNotificationUnreadStatus(
  client: Client,
  parameters: UpdateNotificationUnreadStatus,
  options?: RequestOptions,
): Promise<Notification> {
  const config: SendRequestOptions<Notification> = {
    url: `/notifications/${parameters.id}/unread`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'unread'),
    },
    schema: NotificationSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the board a notification is associated with */
export function getNotificationBoard<const P extends GetNotificationBoard>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Board, P>> {
  const config: SendRequestOptions<Board> = {
    url: `/notifications/${parameters.id}/board`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Board, P>>;
}

/** Get the card a notification is associated with */
export function getNotificationCard<const P extends GetNotificationCard>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Card, P>> {
  const config: SendRequestOptions<Card> = {
    url: `/notifications/${parameters.id}/card`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: CardSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Card, P>>;
}

/** Get the list a notification is associated with */
export function getNotificationList<const P extends GetNotificationList>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<TrelloList, P>> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/notifications/${parameters.id}/list`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<TrelloList, P>>;
}

/** Get the member (not the creator) a notification is about */
export function getNotificationMember<const P extends GetNotificationMember>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Member, P>> {
  const config: SendRequestOptions<Member> = {
    url: `/notifications/${parameters.id}/member`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Member, P>>;
}

/** Get the member who created the notification */
export function getNotificationCreator<const P extends GetNotificationCreator>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Member, P>> {
  const config: SendRequestOptions<Member> = {
    url: `/notifications/${parameters.id}/memberCreator`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Member, P>>;
}

/** Get the organization a notification is associated with */
export function getNotificationOrganization<const P extends GetNotificationOrganization>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Organization, P>> {
  const config: SendRequestOptions<Organization> = {
    url: `/notifications/${parameters.id}/organization`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: OrganizationSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Organization, P>>;
}

export function markNotificationRead(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateNotification(client, { ...parameters, unread: false }, options);
}

export function markNotificationUnread(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateNotification(client, { ...parameters, unread: true }, options);
}

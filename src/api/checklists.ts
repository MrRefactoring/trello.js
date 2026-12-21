import type { Collection } from '#/core/collection';
import type { Selected } from '#/core/selection';
import { collection } from '#/core/collection';
import { ChecklistSchema, type Checklist } from '#/models/checklist';
import { FieldValueSchema, type FieldValue } from '#/models/fieldValue';
import { BoardSchema, type Board } from '#/models/board';
import { CardSchema, type Card } from '#/models/card';
import { CheckItemSchema, type CheckItem } from '#/models/checkItem';
import type { CreateChecklist } from '#/parameters/createChecklist';
import type { GetChecklist } from '#/parameters/getChecklist';
import type { UpdateChecklist } from '#/parameters/updateChecklist';
import type { DeleteChecklist } from '#/parameters/deleteChecklist';
import type { GetChecklistField } from '#/parameters/getChecklistField';
import type { UpdateChecklistField } from '#/parameters/updateChecklistField';
import type { GetChecklistBoard } from '#/parameters/getChecklistBoard';
import type { GetChecklistCards } from '#/parameters/getChecklistCards';
import type { GetChecklistItems } from '#/parameters/getChecklistItems';
import type { CreateChecklistItem } from '#/parameters/createChecklistItem';
import type { GetChecklistItem } from '#/parameters/getChecklistItem';
import type { DeleteChecklistItem } from '#/parameters/deleteChecklistItem';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

export async function createChecklist(
  client: Client,
  parameters: CreateChecklist,
  options?: RequestOptions,
): Promise<Checklist> {
  const config: SendRequestOptions<Checklist> = {
    url: '/checklists',
    method: 'POST',
    searchParams: {
      idCard: parameters.idCard,
      name: parameters.name,
      pos: parameters.pos,
      idChecklistSource: parameters.idChecklistSource,
    },
    schema: ChecklistSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export function getChecklist<const P extends GetChecklist>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Checklist, P>> {
  const config: SendRequestOptions<Checklist> = {
    url: `/checklists/${parameters.id}`,
    method: 'GET',
    searchParams: {
      cards: parameters.cards,
      checkItems: parameters.checkItems,
      checkItem_fields: parameters.checkItemFields,
      fields: parameters.fields,
    },
    schema: ChecklistSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Checklist, P>>;
}

/** Update an existing checklist. */
export async function updateChecklist(
  client: Client,
  parameters: UpdateChecklist,
  options?: RequestOptions,
): Promise<Checklist> {
  const config: SendRequestOptions<Checklist> = {
    url: `/checklists/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      name: parameters.name,
      pos: parameters.pos,
    },
    schema: ChecklistSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a checklist */
export async function deleteChecklist(
  client: Client,
  parameters: DeleteChecklist,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/checklists/${parameters.id}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function getChecklistField<T = unknown>(
  client: Client,
  parameters: GetChecklistField,
  options?: RequestOptions,
): Promise<FieldValue<T>> {
  const config: SendRequestOptions<FieldValue<T>> = {
    url: `/checklists/${parameters.id}/${parameters.field}`,
    method: 'GET',
    schema: FieldValueSchema as z.ZodType<FieldValue<T>>,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function updateChecklistField(
  client: Client,
  parameters: UpdateChecklistField,
  options?: RequestOptions,
): Promise<Checklist> {
  const config: SendRequestOptions<Checklist> = {
    url: `/checklists/${parameters.id}/${parameters.field}`,
    method: 'PUT',
    searchParams: {
      value: parameters.value,
    },
    schema: ChecklistSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export function getChecklistBoard<const P extends GetChecklistBoard>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Board, P>> {
  const config: SendRequestOptions<Board> = {
    url: `/checklists/${parameters.id}/board`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Board, P>>;
}

export function getChecklistCards(
  client: Client,
  parameters: GetChecklistCards,
  options?: RequestOptions,
): Collection<Card> {
  const config: SendRequestOptions<Card[]> = {
    url: `/checklists/${parameters.id}/cards`,
    method: 'GET',
    schema: z.array(CardSchema),
    signal: options?.signal,
  };

  return collection<Card>(client.sendRequest(config) as Promise<Card[]>, undefined, undefined, options?.signal);
}

export function getChecklistItems<const P extends GetChecklistItems>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<CheckItem, P>> {
  const config: SendRequestOptions<CheckItem[]> = {
    url: `/checklists/${parameters.id}/checkItems`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: z.array(CheckItemSchema),
    signal: options?.signal,
  };

  return collection<Selected<CheckItem, P>>(
    client.sendRequest(config) as Promise<Selected<CheckItem, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

export async function createChecklistItem(
  client: Client,
  parameters: CreateChecklistItem,
  options?: RequestOptions,
): Promise<CheckItem> {
  const config: SendRequestOptions<CheckItem> = {
    url: `/checklists/${parameters.id}/checkItems`,
    method: 'POST',
    searchParams: {
      name: parameters.name,
      pos: parameters.pos,
      checked: parameters.checked,
      due: parameters.due,
      dueReminder: parameters.dueReminder,
      idMember: parameters.idMember,
    },
    schema: CheckItemSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export function getChecklistItem<const P extends GetChecklistItem>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<CheckItem, P>> {
  const config: SendRequestOptions<CheckItem> = {
    url: `/checklists/${parameters.id}/checkItems/${parameters.idCheckItem}`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: CheckItemSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<CheckItem, P>>;
}

/** Remove an item from a checklist */
export async function deleteChecklistItem(
  client: Client,
  parameters: DeleteChecklistItem,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/checklists/${parameters.id}/checkItems/${parameters.idCheckItem}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

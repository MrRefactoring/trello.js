import type { Collection } from '#/core/collection';
import { aliasValue } from '#/core/aliasValue';
import type { Selected } from '#/core/selection';
import { byId } from '#/core/collection';
import { TrelloListSchema, type TrelloList } from '#/models/trelloList';
import { ActionSchema, type Action } from '#/models/action';
import { BoardSchema, type Board } from '#/models/board';
import { CardSchema, type Card } from '#/models/card';
import type { GetList } from '#/parameters/getList';
import type { UpdateList } from '#/parameters/updateList';
import type { CreateList } from '#/parameters/createList';
import type { ArchiveAllListCards } from '#/parameters/archiveAllListCards';
import type { MoveAllListCards } from '#/parameters/moveAllListCards';
import type { ArchiveList } from '#/parameters/archiveList';
import type { MoveListToBoard } from '#/parameters/moveListToBoard';
import type { UpdateListField } from '#/parameters/updateListField';
import type { GetListActions } from '#/parameters/getListActions';
import type { GetListBoard } from '#/parameters/getListBoard';
import type { GetListCards } from '#/parameters/getListCards';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Get information about a List */
export function getList<const P extends GetList>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<TrelloList, P>> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/lists/${parameters.id}`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<TrelloList, P>>;
}

/** Update the properties of a List */
export async function updateList(
  client: Client,
  parameters: UpdateList,
  options?: RequestOptions,
): Promise<TrelloList> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/lists/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      name: parameters.name,
      closed: parameters.closed,
      idBoard: parameters.idBoard,
      pos: parameters.pos,
      subscribed: parameters.subscribed,
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Create a new List on a Board */
export async function createList(
  client: Client,
  parameters: CreateList,
  options?: RequestOptions,
): Promise<TrelloList> {
  const config: SendRequestOptions<TrelloList> = {
    url: '/lists',
    method: 'POST',
    searchParams: {
      name: parameters.name,
      idBoard: parameters.idBoard,
      idListSource: parameters.idListSource,
      pos: parameters.pos,
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Archive all cards in a list */
export async function archiveAllListCards(
  client: Client,
  parameters: ArchiveAllListCards,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/lists/${parameters.id}/archiveAllCards`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Move all Cards in a List */
export async function moveAllListCards(
  client: Client,
  parameters: MoveAllListCards,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/lists/${parameters.id}/moveAllCards`,
    method: 'POST',
    searchParams: {
      idBoard: parameters.idBoard,
      idList: parameters.idList,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Archive or unarchive a list */
export async function archiveList(
  client: Client,
  parameters: ArchiveList,
  options?: RequestOptions,
): Promise<TrelloList> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/lists/${parameters.id}/closed`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'closed'),
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Move a List to a different Board */
export async function moveListToBoard(
  client: Client,
  parameters: MoveListToBoard,
  options?: RequestOptions,
): Promise<TrelloList> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/lists/${parameters.id}/idBoard`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'idBoard'),
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Rename a list */
export async function updateListField(
  client: Client,
  parameters: UpdateListField,
  options?: RequestOptions,
): Promise<TrelloList> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/lists/${parameters.id}/${parameters.field}`,
    method: 'PUT',
    searchParams: {
      value: parameters.value,
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the Actions on a List */
export function getListActions<const P extends GetListActions>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Action, P>> {
  const config: SendRequestOptions<Action[]> = {
    url: `/lists/${parameters.id}/actions`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
      fields: parameters.fields,
      format: parameters.format,
      idModels: parameters.idModels,
      limit: parameters.limit,
      member: parameters.member,
      member_fields: parameters.memberFields,
      memberCreator: parameters.memberCreator,
      memberCreator_fields: parameters.memberCreatorFields,
      page: parameters.page,
      reactions: parameters.reactions,
      before: parameters.before,
      since: parameters.since,
      entities: parameters.entities,
    },
    schema: z.array(ActionSchema),
    signal: options?.signal,
  };

  return byId<Selected<Action, P>>(
    before =>
      client.sendRequest(
        before === undefined
          ? config
          : { ...config, searchParams: { ...config.searchParams, page: undefined, before } },
      ) as Promise<Selected<Action, P>[]>,
    options?.signal,
  );
}

/** Get the board a list is on */
export function getListBoard<const P extends GetListBoard>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Board, P>> {
  const config: SendRequestOptions<Board> = {
    url: `/lists/${parameters.id}/board`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Board, P>>;
}

/** List the cards in a list */
export function getListCards<const P extends GetListCards>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Card, P>> {
  const config: SendRequestOptions<Card[]> = {
    url: `/lists/${parameters.id}/cards`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      limit: parameters.limit,
      since: parameters.since,
      before: parameters.before,
    },
    schema: z.array(CardSchema),
    signal: options?.signal,
  };

  return byId<Selected<Card, P>>(
    before =>
      client.sendRequest(
        before === undefined ? config : { ...config, searchParams: { ...config.searchParams, before } },
      ) as Promise<Selected<Card, P>[]>,
    options?.signal,
  );
}

export function restoreList(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateList(client, { ...parameters, closed: false }, options);
}

export function subscribeToList(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateList(client, { ...parameters, subscribed: true }, options);
}

export function unsubscribeFromList(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateList(client, { ...parameters, subscribed: false }, options);
}

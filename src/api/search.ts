import type * as Params from '#/parameters';
import type { Collection } from '#/core/collection';
import type { Selected } from '#/core/selection';
import { collection } from '#/core/collection';
import { serializeQuery } from '#/core/searchQuery';

export * from '#/core/searchQuery';
import { SearchResultSchema, type SearchResult } from '#/models/searchResult';
import { MemberSchema, type Member } from '#/models/member';
import type { Search } from '#/parameters/search';
import type { SearchMembers } from '#/parameters/searchMembers';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Find what you're looking for in Trello */
export function search<const P extends Search>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<SearchResult, P, never>> {
  const config: SendRequestOptions<SearchResult> = {
    url: '/search',
    method: 'GET',
    searchParams: {
      query: serializeQuery(parameters.query),
      idBoards: parameters.idBoards,
      idOrganizations: Array.isArray(parameters.idOrganizations)
        ? parameters.idOrganizations.join(',')
        : parameters.idOrganizations,
      idCards: Array.isArray(parameters.idCards) ? parameters.idCards.join(',') : parameters.idCards,
      modelTypes: parameters.modelTypes,
      board_fields: Array.isArray(parameters.boardFields) ? parameters.boardFields.join(',') : parameters.boardFields,
      boards_limit: parameters.boardsLimit,
      board_organization: parameters.boardOrganization,
      card_fields: Array.isArray(parameters.cardFields) ? parameters.cardFields.join(',') : parameters.cardFields,
      cards_limit: parameters.cardsLimit,
      cards_page: parameters.cardsPage,
      card_board: parameters.cardBoard,
      card_list: parameters.cardList,
      card_members: parameters.cardMembers,
      card_stickers: parameters.cardStickers,
      card_attachments: parameters.cardAttachments,
      organization_fields: parameters.organizationFields,
      organizations_limit: parameters.organizationsLimit,
      member_fields: parameters.memberFields,
      members_limit: parameters.membersLimit,
      partial: parameters.partial,
    },
    schema: SearchResultSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<SearchResult, P, never>>;
}

/** Search for Trello members. */
export function searchMembers(client: Client, parameters: SearchMembers, options?: RequestOptions): Collection<Member> {
  const config: SendRequestOptions<Member[]> = {
    url: '/search/members/',
    method: 'GET',
    searchParams: {
      query: parameters.query,
      limit: parameters.limit,
      idBoard: parameters.idBoard,
      idOrganization: parameters.idOrganization,
      onlyOrgMembers: parameters.onlyOrgMembers,
    },
    schema: z.array(MemberSchema),
    signal: options?.signal,
  };

  return collection<Member>(client.sendRequest(config) as Promise<Member[]>, undefined, undefined, options?.signal);
}

export function searchCards<const P extends Omit<Params.Search, 'modelTypes'>>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<NonNullable<Selected<SearchResult, P, never>['cards']>[number]> {
  const load = async (cardsPage?: number) =>
    ((await search(client, { ...parameters, modelTypes: 'cards', cardsPage }, options)).cards ?? []) as NonNullable<
      Selected<SearchResult, P, never>['cards']
    >;

  return collection(
    load(parameters.cardsPage),
    (_, index) => {
      const page = (parameters.cardsPage ?? 0) + index;

      return page <= 100 ? load(page) : undefined;
    },
    undefined,
    options?.signal,
  );
}

export function searchBoards<const P extends Omit<Params.Search, 'modelTypes'>>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<NonNullable<Selected<SearchResult, P, never>['boards']>[number]> {
  const load = async (cardsPage?: number) =>
    ((await search(client, { ...parameters, modelTypes: 'boards', cardsPage }, options)).boards ?? []) as NonNullable<
      Selected<SearchResult, P, never>['boards']
    >;

  return collection(load(parameters.cardsPage), undefined, undefined, options?.signal);
}

export function searchOrganizations<const P extends Omit<Params.Search, 'modelTypes'>>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<NonNullable<Selected<SearchResult, P, never>['organizations']>[number]> {
  const load = async (cardsPage?: number) =>
    ((await search(client, { ...parameters, modelTypes: 'organizations', cardsPage }, options)).organizations ??
      []) as NonNullable<Selected<SearchResult, P, never>['organizations']>;

  return collection(load(parameters.cardsPage), undefined, undefined, options?.signal);
}

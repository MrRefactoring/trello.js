import type { Collection } from '#/core/collection';
import { aliasValue } from '#/core/aliasValue';
import type { Selected } from '#/core/selection';
import { byId, collection } from '#/core/collection';
import { PluginDataSchema } from '#/models/pluginData';
import { MembershipsSchema, type Memberships } from '#/models/memberships';
import { BoardSchema, type Board } from '#/models/board';
import { FieldValueSchema, type FieldValue } from '#/models/fieldValue';
import { ActionSchema, type Action } from '#/models/action';
import { BoardStarsSchema, type BoardStars } from '#/models/boardStars';
import { ChecklistSchema, type Checklist } from '#/models/checklist';
import { CardSchema, type Card } from '#/models/card';
import { CustomFieldSchema, type CustomField } from '#/models/customField';
import { LabelSchema, type Label } from '#/models/label';
import { TrelloListSchema, type TrelloList } from '#/models/trelloList';
import { MemberSchema, type Member } from '#/models/member';
import { BoardMembersResultSchema, type BoardMembersResult } from '#/models/boardMembersResult';
import { BoardMyPrefsSchema, type BoardMyPrefs } from '#/models/boardMyPrefs';
import { TagSchema, type Tag } from '#/models/tag';
import { PluginSchema, type Plugin } from '#/models/plugin';
import { ExportSchema, type Export } from '#/models/export';
import type { GetBoardMemberships } from '#/parameters/getBoardMemberships';
import type { GetBoard } from '#/parameters/getBoard';
import type { UpdateBoard } from '#/parameters/updateBoard';
import type { DeleteBoard } from '#/parameters/deleteBoard';
import type { GetBoardField } from '#/parameters/getBoardField';
import type { GetBoardActions } from '#/parameters/getBoardActions';
import type { GetBoardStars } from '#/parameters/getBoardStars';
import type { GetBoardChecklists } from '#/parameters/getBoardChecklists';
import type { GetBoardCards } from '#/parameters/getBoardCards';
import type { GetBoardCardsByFilter } from '#/parameters/getBoardCardsByFilter';
import type { GetBoardCustomFields } from '#/parameters/getBoardCustomFields';
import type { GetBoardLabels } from '#/parameters/getBoardLabels';
import type { CreateBoardLabel } from '#/parameters/createBoardLabel';
import type { GetBoardLists } from '#/parameters/getBoardLists';
import type { CreateBoardList } from '#/parameters/createBoardList';
import type { GetBoardListsByFilter } from '#/parameters/getBoardListsByFilter';
import type { GetBoardMembers } from '#/parameters/getBoardMembers';
import type { InviteBoardMember } from '#/parameters/inviteBoardMember';
import type { UpdateBoardMember } from '#/parameters/updateBoardMember';
import type { RemoveBoardMember } from '#/parameters/removeBoardMember';
import type { UpdateBoardMembership } from '#/parameters/updateBoardMembership';
import type { UpdateBoardEmailPosition } from '#/parameters/updateBoardEmailPosition';
import type { UpdateBoardEmailList } from '#/parameters/updateBoardEmailList';
import type { UpdateBoardShowSidebar } from '#/parameters/updateBoardShowSidebar';
import type { UpdateBoardShowSidebarActivity } from '#/parameters/updateBoardShowSidebarActivity';
import type { UpdateBoardShowSidebarBoardActions } from '#/parameters/updateBoardShowSidebarBoardActions';
import type { UpdateBoardShowSidebarMembers } from '#/parameters/updateBoardShowSidebarMembers';
import type { CreateBoard } from '#/parameters/createBoard';
import type { GenerateBoardCalendarKey } from '#/parameters/generateBoardCalendarKey';
import type { GenerateBoardEmailKey } from '#/parameters/generateBoardEmailKey';
import type { AddBoardTag } from '#/parameters/addBoardTag';
import type { MarkBoardAsViewed } from '#/parameters/markBoardAsViewed';
import type { GetBoardPlugins } from '#/parameters/getBoardPlugins';
import type { EnableBoardPlugin } from '#/parameters/enableBoardPlugin';
import type { DisableBoardPlugin } from '#/parameters/disableBoardPlugin';
import type { GetBoardPowerUps } from '#/parameters/getBoardPowerUps';
import type { CreateBoardExport } from '#/parameters/createBoardExport';
import type { GetBoardExport } from '#/parameters/getBoardExport';
import type { DeleteBoardExport } from '#/parameters/deleteBoardExport';
import type { DownloadBoardExport } from '#/parameters/downloadBoardExport';
import type { GetBoardMostRecentExport } from '#/parameters/getBoardMostRecentExport';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Get information about the memberships users have to the board. */
export function getBoardMemberships<const P extends GetBoardMemberships>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Memberships, P>> {
  const config: SendRequestOptions<Memberships[]> = {
    url: `/boards/${parameters.id}/memberships`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
      activity: parameters.activity,
      orgMemberType: parameters.orgMemberType,
      member: parameters.member,
      member_fields: Array.isArray(parameters.memberFields)
        ? parameters.memberFields.join(',')
        : parameters.memberFields,
    },
    schema: z.array(MembershipsSchema),
    signal: options?.signal,
  };

  return collection<Selected<Memberships, P>>(
    client.sendRequest(config) as Promise<Selected<Memberships, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Request a single board. */
export function getBoard<const P extends GetBoard>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Board, P>> {
  const config: SendRequestOptions<Board> = {
    url: `/boards/${parameters.id}`,
    method: 'GET',
    searchParams: {
      actions: parameters.actions,
      boardStars: parameters.boardStars,
      cards: parameters.cards,
      card_pluginData: parameters.cardPluginData,
      checklists: parameters.checklists,
      customFields: parameters.customFields,
      fields: parameters.fields,
      labels: parameters.labels,
      lists: parameters.lists,
      members: parameters.members,
      memberships: parameters.memberships,
      pluginData: parameters.pluginData,
      organization: parameters.organization,
      organization_pluginData: parameters.organizationPluginData,
      myPrefs: parameters.myPrefs,
      tags: parameters.tags,
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Board, P>>;
}

/** Update an existing board by id */
export async function updateBoard(client: Client, parameters: UpdateBoard, options?: RequestOptions): Promise<Board> {
  const config: SendRequestOptions<Board> = {
    url: `/boards/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      name: parameters.name,
      desc: parameters.desc,
      closed: parameters.closed,
      subscribed: parameters.subscribed,
      idOrganization: parameters.idOrganization,
      'prefs/permissionLevel': parameters['prefs/permissionLevel'],
      'prefs/selfJoin': parameters['prefs/selfJoin'],
      'prefs/cardCovers': parameters['prefs/cardCovers'],
      'prefs/hideVotes': parameters['prefs/hideVotes'],
      'prefs/invitations': parameters['prefs/invitations'],
      'prefs/voting': parameters['prefs/voting'],
      'prefs/comments': parameters['prefs/comments'],
      'prefs/background': parameters['prefs/background'],
      'prefs/cardAging': parameters['prefs/cardAging'],
      'prefs/calendarFeedEnabled': parameters['prefs/calendarFeedEnabled'],
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a board. */
export async function deleteBoard(client: Client, parameters: DeleteBoard, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/boards/${parameters.id}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a single, specific field on a board */
export async function getBoardField<T = unknown>(
  client: Client,
  parameters: GetBoardField,
  options?: RequestOptions,
): Promise<FieldValue<T>> {
  const config: SendRequestOptions<FieldValue<T>> = {
    url: `/boards/${parameters.id}/${parameters.field}`,
    method: 'GET',
    schema: FieldValueSchema as z.ZodType<FieldValue<T>>,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Get all of the actions of a Board. See [Nested
 * Resources](https://developer.atlassian.com/cloud/trello/guides/rest-api/nested-resources/) for more information.
 */
export function getBoardActions<const P extends GetBoardActions>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Action, P>> {
  const config: SendRequestOptions<Action[]> = {
    url: `/boards/${parameters.boardId}/actions`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      filter: parameters.filter,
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

export function getBoardStars(
  client: Client,
  parameters: GetBoardStars,
  options?: RequestOptions,
): Collection<BoardStars> {
  const config: SendRequestOptions<BoardStars[]> = {
    url: `/boards/${parameters.boardId}/boardStars`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
    },
    schema: z.array(BoardStarsSchema),
    signal: options?.signal,
  };

  return collection<BoardStars>(
    client.sendRequest(config) as Promise<BoardStars[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get all of the checklists on a Board. */
export function getBoardChecklists(
  client: Client,
  parameters: GetBoardChecklists,
  options?: RequestOptions,
): Collection<Checklist> {
  const config: SendRequestOptions<Checklist[]> = {
    url: `/boards/${parameters.id}/checklists`,
    method: 'GET',
    schema: z.array(ChecklistSchema),
    signal: options?.signal,
  };

  return collection<Checklist>(
    client.sendRequest(config) as Promise<Checklist[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/**
 * Get all of the open Cards on a Board. See [Nested
 * Resources](https://developer.atlassian.com/cloud/trello/guides/rest-api/nested-resources/) for more information.
 */
export function getBoardCards<const P extends GetBoardCards>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Card, P>> {
  const config: SendRequestOptions<Card[]> = {
    url: `/boards/${parameters.id}/cards`,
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

/**
 * Get the Cards on a Board that match a given filter. See [Nested
 * Resources](https://developer.atlassian.com/cloud/trello/guides/rest-api/nested-resources/) for more information.
 */
export function getBoardCardsByFilter<const P extends GetBoardCardsByFilter>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Card, P>> {
  const config: SendRequestOptions<Card[]> = {
    url: `/boards/${parameters.id}/cards/${parameters.filter}`,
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

/** Get the Custom Field Definitions that exist on a board. */
export function getBoardCustomFields(
  client: Client,
  parameters: GetBoardCustomFields,
  options?: RequestOptions,
): Collection<CustomField> {
  const config: SendRequestOptions<CustomField[]> = {
    url: `/boards/${parameters.id}/customFields`,
    method: 'GET',
    schema: z.array(CustomFieldSchema),
    signal: options?.signal,
  };

  return collection<CustomField>(
    client.sendRequest(config) as Promise<CustomField[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get all of the Labels on a Board. */
export function getBoardLabels<const P extends GetBoardLabels>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Label, P>> {
  const config: SendRequestOptions<Label[]> = {
    url: `/boards/${parameters.id}/labels`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      limit: parameters.limit,
    },
    schema: z.array(LabelSchema),
    signal: options?.signal,
  };

  return collection<Selected<Label, P>>(
    client.sendRequest(config) as Promise<Selected<Label, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Create a new Label on a Board. */
export async function createBoardLabel(
  client: Client,
  parameters: CreateBoardLabel,
  options?: RequestOptions,
): Promise<Label> {
  const config: SendRequestOptions<Label> = {
    url: `/boards/${parameters.id}/labels`,
    method: 'POST',
    searchParams: {
      name: parameters.name,
      color: parameters.color,
    },
    schema: LabelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the Lists on a Board */
export function getBoardLists<const P extends GetBoardLists>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<TrelloList, P>> {
  const config: SendRequestOptions<TrelloList[]> = {
    url: `/boards/${parameters.id}/lists`,
    method: 'GET',
    searchParams: {
      cards: parameters.cards,
      card_fields: parameters.cardFields,
      filter: parameters.filter,
      fields: parameters.fields,
    },
    schema: z.array(TrelloListSchema),
    signal: options?.signal,
  };

  return collection<Selected<TrelloList, P>>(
    client.sendRequest(config) as Promise<Selected<TrelloList, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Create a new List on a Board. */
export async function createBoardList(
  client: Client,
  parameters: CreateBoardList,
  options?: RequestOptions,
): Promise<TrelloList> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/boards/${parameters.id}/lists`,
    method: 'POST',
    searchParams: {
      name: parameters.name,
      pos: parameters.pos,
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export function getBoardListsByFilter(
  client: Client,
  parameters: GetBoardListsByFilter,
  options?: RequestOptions,
): Collection<TrelloList> {
  const config: SendRequestOptions<TrelloList[]> = {
    url: `/boards/${parameters.id}/lists/${parameters.filter}`,
    method: 'GET',
    schema: z.array(TrelloListSchema),
    signal: options?.signal,
  };

  return collection<TrelloList>(
    client.sendRequest(config) as Promise<TrelloList[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get the Members for a board */
export function getBoardMembers(
  client: Client,
  parameters: GetBoardMembers,
  options?: RequestOptions,
): Collection<Member> {
  const config: SendRequestOptions<Member[]> = {
    url: `/boards/${parameters.id}/members`,
    method: 'GET',
    schema: z.array(MemberSchema),
    signal: options?.signal,
  };

  return collection<Member>(client.sendRequest(config) as Promise<Member[]>, undefined, undefined, options?.signal);
}

/** Invite a Member to a Board via their email address. */
export async function inviteBoardMember(
  client: Client,
  parameters: InviteBoardMember,
  options?: RequestOptions,
): Promise<BoardMembersResult> {
  const config: SendRequestOptions<BoardMembersResult> = {
    url: `/boards/${parameters.id}/members`,
    method: 'PUT',
    searchParams: {
      email: parameters.email,
      type: parameters.type,
    },
    body: {
      fullName: parameters.fullName,
    },
    schema: BoardMembersResultSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Add a member to the board. */
export async function updateBoardMember(
  client: Client,
  parameters: UpdateBoardMember,
  options?: RequestOptions,
): Promise<BoardMembersResult> {
  const config: SendRequestOptions<BoardMembersResult> = {
    url: `/boards/${parameters.id}/members/${parameters.idMember}`,
    method: 'PUT',
    searchParams: {
      type: parameters.type,
      allowBillableGuest: parameters.allowBillableGuest,
    },
    schema: BoardMembersResultSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function removeBoardMember(
  client: Client,
  parameters: RemoveBoardMember,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/boards/${parameters.id}/members/${parameters.idMember}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update an existing board by id */
export async function updateBoardMembership(
  client: Client,
  parameters: UpdateBoardMembership,
  options?: RequestOptions,
): Promise<Memberships> {
  const config: SendRequestOptions<Memberships> = {
    url: `/boards/${parameters.id}/memberships/${parameters.idMembership}`,
    method: 'PUT',
    searchParams: {
      type: parameters.type,
      member_fields: Array.isArray(parameters.memberFields)
        ? parameters.memberFields.join(',')
        : parameters.memberFields,
    },
    schema: MembershipsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update emailPosition Pref on a Board */
export async function updateBoardEmailPosition(
  client: Client,
  parameters: UpdateBoardEmailPosition,
  options?: RequestOptions,
): Promise<BoardMyPrefs> {
  const config: SendRequestOptions<BoardMyPrefs> = {
    url: `/boards/${parameters.id}/myPrefs/emailPosition`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'position'),
    },
    schema: BoardMyPrefsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Change the default list that email-to-board cards are created in. */
export async function updateBoardEmailList(
  client: Client,
  parameters: UpdateBoardEmailList,
  options?: RequestOptions,
): Promise<BoardMyPrefs> {
  const config: SendRequestOptions<BoardMyPrefs> = {
    url: `/boards/${parameters.id}/myPrefs/idEmailList`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'idList'),
    },
    schema: BoardMyPrefsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function updateBoardShowSidebar(
  client: Client,
  parameters: UpdateBoardShowSidebar,
  options?: RequestOptions,
): Promise<BoardMyPrefs> {
  const config: SendRequestOptions<BoardMyPrefs> = {
    url: `/boards/${parameters.id}/myPrefs/showSidebar`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'visible'),
    },
    schema: BoardMyPrefsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function updateBoardShowSidebarActivity(
  client: Client,
  parameters: UpdateBoardShowSidebarActivity,
  options?: RequestOptions,
): Promise<BoardMyPrefs> {
  const config: SendRequestOptions<BoardMyPrefs> = {
    url: `/boards/${parameters.id}/myPrefs/showSidebarActivity`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'visible'),
    },
    schema: BoardMyPrefsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function updateBoardShowSidebarBoardActions(
  client: Client,
  parameters: UpdateBoardShowSidebarBoardActions,
  options?: RequestOptions,
): Promise<BoardMyPrefs> {
  const config: SendRequestOptions<BoardMyPrefs> = {
    url: `/boards/${parameters.id}/myPrefs/showSidebarBoardActions`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'visible'),
    },
    schema: BoardMyPrefsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function updateBoardShowSidebarMembers(
  client: Client,
  parameters: UpdateBoardShowSidebarMembers,
  options?: RequestOptions,
): Promise<BoardMyPrefs> {
  const config: SendRequestOptions<BoardMyPrefs> = {
    url: `/boards/${parameters.id}/myPrefs/showSidebarMembers`,
    method: 'PUT',
    searchParams: {
      value: aliasValue(parameters, 'visible'),
    },
    schema: BoardMyPrefsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Create a new board. */
export async function createBoard(client: Client, parameters: CreateBoard, options?: RequestOptions): Promise<Board> {
  const config: SendRequestOptions<Board> = {
    url: '/boards/',
    method: 'POST',
    searchParams: {
      name: parameters.name,
      defaultLabels: parameters.defaultLabels,
      defaultLists: parameters.defaultLists,
      desc: parameters.desc,
      idOrganization: parameters.idOrganization,
      idBoardSource: parameters.idBoardSource,
      keepFromSource: parameters.keepFromSource,
      powerUps: parameters.powerUps,
      prefs_permissionLevel: parameters.prefsPermissionLevel,
      prefs_voting: parameters.prefsVoting,
      prefs_comments: parameters.prefsComments,
      prefs_invitations: parameters.prefsInvitations,
      prefs_selfJoin: parameters.prefsSelfJoin,
      prefs_cardCovers: parameters.prefsCardCovers,
      prefs_background: parameters.prefsBackground,
      prefs_cardAging: parameters.prefsCardAging,
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Create a new board. */
export async function generateBoardCalendarKey(
  client: Client,
  parameters: GenerateBoardCalendarKey,
  options?: RequestOptions,
): Promise<Board> {
  const config: SendRequestOptions<Board> = {
    url: `/boards/${parameters.id}/calendarKey/generate`,
    method: 'POST',
    schema: BoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function generateBoardEmailKey(
  client: Client,
  parameters: GenerateBoardEmailKey,
  options?: RequestOptions,
): Promise<Board> {
  const config: SendRequestOptions<Board> = {
    url: `/boards/${parameters.id}/emailKey/generate`,
    method: 'POST',
    schema: BoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function addBoardTag(client: Client, parameters: AddBoardTag, options?: RequestOptions): Promise<Tag> {
  const config: SendRequestOptions<Tag> = {
    url: `/boards/${parameters.id}/idTags`,
    method: 'POST',
    searchParams: {
      value: aliasValue(parameters, 'idTag'),
    },
    schema: TagSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function markBoardAsViewed(
  client: Client,
  parameters: MarkBoardAsViewed,
  options?: RequestOptions,
): Promise<Board> {
  const config: SendRequestOptions<Board> = {
    url: `/boards/${parameters.id}/markAsViewed`,
    method: 'POST',
    schema: BoardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the enabled Power-Ups on a board */
export function getBoardPlugins(
  client: Client,
  parameters: GetBoardPlugins,
  options?: RequestOptions,
): Collection<Plugin> {
  const config: SendRequestOptions<Plugin[]> = {
    url: `/boards/${parameters.id}/boardPlugins`,
    method: 'GET',
    schema: z.array(PluginSchema),
    signal: options?.signal,
  };

  return collection<Plugin>(client.sendRequest(config) as Promise<Plugin[]>, undefined, undefined, options?.signal);
}

/** Enable a Power-Up on a Board */
export async function enableBoardPlugin(
  client: Client,
  parameters: EnableBoardPlugin,
  options?: RequestOptions,
): Promise<Plugin> {
  const config: SendRequestOptions<Plugin> = {
    url: `/boards/${parameters.id}/boardPlugins`,
    method: 'POST',
    searchParams: {
      idPlugin: parameters.idPlugin,
    },
    schema: PluginSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Disable a Power-Up on a board */
export async function disableBoardPlugin(
  client: Client,
  parameters: DisableBoardPlugin,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/boards/${parameters.id}/boardPlugins/${parameters.idPlugin}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** List the Power-Ups on a board */
export function getBoardPowerUps(
  client: Client,
  parameters: GetBoardPowerUps,
  options?: RequestOptions,
): Collection<Plugin> {
  const config: SendRequestOptions<Plugin[]> = {
    url: `/boards/${parameters.id}/plugins`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
    },
    schema: z.array(PluginSchema),
    signal: options?.signal,
  };

  return collection<Plugin>(client.sendRequest(config) as Promise<Plugin[]>, undefined, undefined, options?.signal);
}

/** Kick off an export of a board. Only one export may be in progress for a board at a time. */
export async function createBoardExport(
  client: Client,
  parameters: CreateBoardExport,
  options?: RequestOptions,
): Promise<Export> {
  const config: SendRequestOptions<Export> = {
    url: `/boards/${parameters.id}/exports`,
    method: 'POST',
    searchParams: {
      attachments: parameters.attachments,
      attachment_age: parameters.attachmentAge,
    },
    schema: ExportSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the status of a board export */
export async function getBoardExport(
  client: Client,
  parameters: GetBoardExport,
  options?: RequestOptions,
): Promise<Export> {
  const config: SendRequestOptions<Export> = {
    url: `/boards/${parameters.id}/exports/${parameters.idExport}`,
    method: 'GET',
    schema: ExportSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Soft-delete a board export */
export async function deleteBoardExport(
  client: Client,
  parameters: DeleteBoardExport,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/boards/${parameters.id}/exports/${parameters.idExport}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Download the exported file. Redirects to the file location if the export is ready, or errors if it is not. */
export async function downloadBoardExport(
  client: Client,
  parameters: DownloadBoardExport,
  options?: RequestOptions,
): Promise<unknown> {
  const config: SendRequestOptions<unknown> = {
    url: `/boards/${parameters.id}/exports/${parameters.idExport}/download`,
    method: 'GET',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the most recent successful export for a board */
export async function getBoardMostRecentExport(
  client: Client,
  parameters: GetBoardMostRecentExport,
  options?: RequestOptions,
): Promise<Export> {
  const config: SendRequestOptions<Export> = {
    url: `/boards/${parameters.id}/exports/mostRecent`,
    method: 'GET',
    schema: ExportSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export function moveBoardToOrganization(
  client: Client,
  parameters: { id: string; idOrganization: string },
  options?: RequestOptions,
) {
  return updateBoard(client, { ...parameters }, options);
}

export function archiveBoard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateBoard(client, { ...parameters, closed: true }, options);
}

export function restoreBoard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateBoard(client, { ...parameters, closed: false }, options);
}

export function subscribeToBoard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateBoard(client, { ...parameters, subscribed: 'true' }, options);
}

export function unsubscribeFromBoard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateBoard(client, { ...parameters, subscribed: 'false' }, options);
}

/** @experimental */
export function getBoardPluginData(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return collection(
    client.sendRequest({
      url: '/boards/' + parameters.id + '/pluginData',
      method: 'GET',
      schema: z.array(PluginDataSchema),
      signal: options?.signal,
    }),
    undefined,
    undefined,
    options?.signal,
  );
}

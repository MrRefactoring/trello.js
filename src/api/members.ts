import type { Collection } from '#/core/collection';
import { aliasValue } from '#/core/aliasValue';
import type { Selected } from '#/core/selection';
import { byId, collection } from '#/core/collection';
import { PluginDataSchema } from '#/models/pluginData';
import { MemberSchema, type Member } from '#/models/member';
import { FieldValueSchema, type FieldValue } from '#/models/fieldValue';
import { ActionSchema, type Action } from '#/models/action';
import { BoardBackgroundSchema, type BoardBackground } from '#/models/boardBackground';
import { BoardStarsSchema, type BoardStars } from '#/models/boardStars';
import { BoardSchema, type Board } from '#/models/board';
import { CardSchema, type Card } from '#/models/card';
import { CustomEmojiSchema, type CustomEmoji } from '#/models/customEmoji';
import { CustomStickerSchema, type CustomSticker } from '#/models/customSticker';
import { NotificationSchema, type Notification } from '#/models/notification';
import { OrganizationSchema, type Organization } from '#/models/organization';
import { SavedSearchSchema, type SavedSearch } from '#/models/savedSearch';
import { TokenSchema, type Token } from '#/models/token';
import {
  NotificationChannelSettingsSchema,
  type NotificationChannelSettings,
} from '#/models/notificationChannelSettings';
import type { GetMember } from '#/parameters/getMember';
import type { UpdateMember } from '#/parameters/updateMember';
import type { GetMemberField } from '#/parameters/getMemberField';
import type { GetMemberActions } from '#/parameters/getMemberActions';
import type { GetMemberBoardBackgrounds } from '#/parameters/getMemberBoardBackgrounds';
import type { CreateMemberBoardBackground } from '#/parameters/createMemberBoardBackground';
import type { GetMemberBoardBackground } from '#/parameters/getMemberBoardBackground';
import type { UpdateMemberBoardBackground } from '#/parameters/updateMemberBoardBackground';
import type { DeleteMemberBoardBackground } from '#/parameters/deleteMemberBoardBackground';
import type { GetMemberBoardStars } from '#/parameters/getMemberBoardStars';
import type { StarBoard } from '#/parameters/starBoard';
import type { GetMemberBoardStar } from '#/parameters/getMemberBoardStar';
import type { UpdateMemberBoardStar } from '#/parameters/updateMemberBoardStar';
import type { UnstarBoard } from '#/parameters/unstarBoard';
import type { GetMemberBoards } from '#/parameters/getMemberBoards';
import type { GetMemberInvitedBoards } from '#/parameters/getMemberInvitedBoards';
import type { GetMemberCards } from '#/parameters/getMemberCards';
import type { GetMemberCustomBoardBackgrounds } from '#/parameters/getMemberCustomBoardBackgrounds';
import type { CreateMemberCustomBoardBackground } from '#/parameters/createMemberCustomBoardBackground';
import type { GetMemberCustomBoardBackground } from '#/parameters/getMemberCustomBoardBackground';
import type { UpdateMemberCustomBoardBackground } from '#/parameters/updateMemberCustomBoardBackground';
import type { DeleteMemberCustomBoardBackground } from '#/parameters/deleteMemberCustomBoardBackground';
import type { GetMemberCustomEmojis } from '#/parameters/getMemberCustomEmojis';
import type { UploadMemberCustomEmoji } from '#/parameters/uploadMemberCustomEmoji';
import type { GetMemberCustomEmoji } from '#/parameters/getMemberCustomEmoji';
import type { GetMemberCustomStickers } from '#/parameters/getMemberCustomStickers';
import type { UploadMemberCustomSticker } from '#/parameters/uploadMemberCustomSticker';
import type { GetMemberCustomSticker } from '#/parameters/getMemberCustomSticker';
import type { DeleteMemberCustomSticker } from '#/parameters/deleteMemberCustomSticker';
import type { GetMemberNotifications } from '#/parameters/getMemberNotifications';
import type { GetMemberOrganizations } from '#/parameters/getMemberOrganizations';
import type { GetMemberInvitedOrganizations } from '#/parameters/getMemberInvitedOrganizations';
import type { GetMemberSavedSearches } from '#/parameters/getMemberSavedSearches';
import type { CreateMemberSavedSearch } from '#/parameters/createMemberSavedSearch';
import type { GetMemberSavedSearch } from '#/parameters/getMemberSavedSearch';
import type { UpdateMemberSavedSearch } from '#/parameters/updateMemberSavedSearch';
import type { DeleteMemberSavedSearch } from '#/parameters/deleteMemberSavedSearch';
import type { GetMemberTokens } from '#/parameters/getMemberTokens';
import type { UploadMemberAvatar } from '#/parameters/uploadMemberAvatar';
import type { DismissMemberOneTimeMessage } from '#/parameters/dismissMemberOneTimeMessage';
import type { GetMemberNotificationChannelSettings } from '#/parameters/getMemberNotificationChannelSettings';
import type { UpdateMemberNotificationChannelSettings } from '#/parameters/updateMemberNotificationChannelSettings';
import type { GetMemberNotificationChannelSetting } from '#/parameters/getMemberNotificationChannelSetting';
import type { UpdateMemberNotificationChannelSetting } from '#/parameters/updateMemberNotificationChannelSetting';
import type { UpdateMemberNotificationChannelBlockedKey } from '#/parameters/updateMemberNotificationChannelBlockedKey';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Get a member */
export function getMember<const P extends GetMember>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Member, P>> {
  const config: SendRequestOptions<Member> = {
    url: `/members/${parameters.id}`,
    method: 'GET',
    searchParams: {
      actions: parameters.actions,
      boards: parameters.boards,
      boardBackgrounds: parameters.boardBackgrounds,
      boardsInvited: Array.isArray(parameters.boardsInvited)
        ? parameters.boardsInvited.join(',')
        : parameters.boardsInvited,
      boardsInvited_fields: Array.isArray(parameters.boardsInvitedFields)
        ? parameters.boardsInvitedFields.join(',')
        : parameters.boardsInvitedFields,
      boardStars: parameters.boardStars,
      cards: parameters.cards,
      customBoardBackgrounds: parameters.customBoardBackgrounds,
      customEmoji: parameters.customEmoji,
      customStickers: parameters.customStickers,
      fields: parameters.fields,
      notifications: parameters.notifications,
      organizations: parameters.organizations,
      organization_fields: parameters.organizationFields,
      organization_paid_account: parameters.organizationPaidAccount,
      organizationsInvited: parameters.organizationsInvited,
      organizationsInvited_fields: parameters.organizationsInvitedFields,
      paid_account: parameters.paidAccount,
      savedSearches: parameters.savedSearches,
      tokens: parameters.tokens,
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Member, P>>;
}

/** Update a Member */
export async function updateMember(
  client: Client,
  parameters: UpdateMember,
  options?: RequestOptions,
): Promise<Member> {
  const config: SendRequestOptions<Member> = {
    url: `/members/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      fullName: parameters.fullName,
      initials: parameters.initials,
      username: parameters.username,
      bio: parameters.bio,
      avatarSource: parameters.avatarSource,
      'prefs/colorBlind': parameters['prefs/colorBlind'],
      'prefs/locale': parameters['prefs/locale'],
      'prefs/minutesBetweenSummaries': parameters['prefs/minutesBetweenSummaries'],
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a particular property of a member */
export async function getMemberField<T = unknown>(
  client: Client,
  parameters: GetMemberField,
  options?: RequestOptions,
): Promise<FieldValue<T>> {
  const config: SendRequestOptions<FieldValue<T>> = {
    url: `/members/${parameters.id}/${parameters.field}`,
    method: 'GET',
    schema: FieldValueSchema as z.ZodType<FieldValue<T>>,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** List the actions for a member */
export function getMemberActions<const P extends GetMemberActions>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Action, P>> {
  const config: SendRequestOptions<Action[]> = {
    url: `/members/${parameters.id}/actions`,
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

/** Get a member's custom board backgrounds */
export function getMemberBoardBackgrounds(
  client: Client,
  parameters: GetMemberBoardBackgrounds,
  options?: RequestOptions,
): Collection<BoardBackground> {
  const config: SendRequestOptions<BoardBackground[]> = {
    url: `/members/${parameters.id}/boardBackgrounds`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
    },
    schema: z.array(BoardBackgroundSchema),
    signal: options?.signal,
  };

  return collection<BoardBackground>(
    client.sendRequest(config) as Promise<BoardBackground[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Upload a new boardBackground */
export async function createMemberBoardBackground(
  client: Client,
  parameters: CreateMemberBoardBackground,
  options?: RequestOptions,
): Promise<BoardBackground[]> {
  const config: SendRequestOptions<BoardBackground[]> = {
    url: `/members/${parameters.id}/boardBackgrounds`,
    method: 'POST',
    searchParams: {
      file: parameters.file,
    },
    schema: z.array(BoardBackgroundSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a member's board background */
export function getMemberBoardBackground<const P extends GetMemberBoardBackground>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<BoardBackground, P>> {
  const config: SendRequestOptions<BoardBackground> = {
    url: `/members/${parameters.id}/boardBackgrounds/${parameters.idBackground}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: BoardBackgroundSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<BoardBackground, P>>;
}

/** Update a board background */
export async function updateMemberBoardBackground(
  client: Client,
  parameters: UpdateMemberBoardBackground,
  options?: RequestOptions,
): Promise<BoardBackground> {
  const config: SendRequestOptions<BoardBackground> = {
    url: `/members/${parameters.id}/boardBackgrounds/${parameters.idBackground}`,
    method: 'PUT',
    searchParams: {
      brightness: parameters.brightness,
      tile: parameters.tile,
    },
    schema: BoardBackgroundSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a board background */
export async function deleteMemberBoardBackground(
  client: Client,
  parameters: DeleteMemberBoardBackground,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/members/${parameters.id}/boardBackgrounds/${parameters.idBackground}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** List a member's board stars */
export function getMemberBoardStars(
  client: Client,
  parameters: GetMemberBoardStars,
  options?: RequestOptions,
): Collection<BoardStars> {
  const config: SendRequestOptions<BoardStars[]> = {
    url: `/members/${parameters.id}/boardStars`,
    method: 'GET',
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

/** Star a new board on behalf of a Member */
export async function starBoard(client: Client, parameters: StarBoard, options?: RequestOptions): Promise<BoardStars> {
  const config: SendRequestOptions<BoardStars> = {
    url: `/members/${parameters.id}/boardStars`,
    method: 'POST',
    searchParams: {
      idBoard: parameters.idBoard,
      pos: parameters.pos,
    },
    schema: BoardStarsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific boardStar */
export async function getMemberBoardStar(
  client: Client,
  parameters: GetMemberBoardStar,
  options?: RequestOptions,
): Promise<BoardStars> {
  const config: SendRequestOptions<BoardStars> = {
    url: `/members/${parameters.id}/boardStars/${parameters.idStar}`,
    method: 'GET',
    schema: BoardStarsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update the position of a starred board */
export async function updateMemberBoardStar(
  client: Client,
  parameters: UpdateMemberBoardStar,
  options?: RequestOptions,
): Promise<BoardStars> {
  const config: SendRequestOptions<BoardStars> = {
    url: `/members/${parameters.id}/boardStars/${parameters.idStar}`,
    method: 'PUT',
    searchParams: {
      pos: parameters.pos,
    },
    schema: BoardStarsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Unstar a board */
export async function unstarBoard(client: Client, parameters: UnstarBoard, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/members/${parameters.id}/boardStars/${parameters.idStar}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Lists the boards that the user is a member of. */
export function getMemberBoards<const P extends GetMemberBoards>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Board, P>> {
  const config: SendRequestOptions<Board[]> = {
    url: `/members/${parameters.id}/boards`,
    method: 'GET',
    searchParams: {
      filter: Array.isArray(parameters.filter) ? parameters.filter.join(',') : parameters.filter,
      fields: parameters.fields,
      lists: parameters.lists,
      organization: parameters.organization,
      organization_fields: Array.isArray(parameters.organizationFields)
        ? parameters.organizationFields.join(',')
        : parameters.organizationFields,
    },
    schema: z.array(BoardSchema),
    signal: options?.signal,
  };

  return collection<Selected<Board, P>>(
    client.sendRequest(config) as Promise<Selected<Board, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get the boards the member has been invited to */
export function getMemberInvitedBoards<const P extends GetMemberInvitedBoards>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Board, P>> {
  const config: SendRequestOptions<Board[]> = {
    url: `/members/${parameters.id}/boardsInvited`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: z.array(BoardSchema),
    signal: options?.signal,
  };

  return collection<Selected<Board, P>>(
    client.sendRequest(config) as Promise<Selected<Board, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Gets the cards a member is on */
export function getMemberCards<const P extends GetMemberCards>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Card, P>> {
  const config: SendRequestOptions<Card[]> = {
    url: `/members/${parameters.id}/cards`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      limit: parameters.limit,
      since: parameters.since,
      before: parameters.before,
      filter: parameters.filter,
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

/** Get a member's custom board backgrounds */
export function getMemberCustomBoardBackgrounds(
  client: Client,
  parameters: GetMemberCustomBoardBackgrounds,
  options?: RequestOptions,
): Collection<BoardBackground> {
  const config: SendRequestOptions<BoardBackground[]> = {
    url: `/members/${parameters.id}/customBoardBackgrounds`,
    method: 'GET',
    schema: z.array(BoardBackgroundSchema),
    signal: options?.signal,
  };

  return collection<BoardBackground>(
    client.sendRequest(config) as Promise<BoardBackground[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Upload a new custom board background */
export async function createMemberCustomBoardBackground(
  client: Client,
  parameters: CreateMemberCustomBoardBackground,
  options?: RequestOptions,
): Promise<BoardBackground> {
  const config: SendRequestOptions<BoardBackground> = {
    url: `/members/${parameters.id}/customBoardBackgrounds`,
    method: 'POST',
    searchParams: {
      file: parameters.file,
    },
    schema: BoardBackgroundSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific custom board background */
export async function getMemberCustomBoardBackground(
  client: Client,
  parameters: GetMemberCustomBoardBackground,
  options?: RequestOptions,
): Promise<BoardBackground> {
  const config: SendRequestOptions<BoardBackground> = {
    url: `/members/${parameters.id}/customBoardBackgrounds/${parameters.idBackground}`,
    method: 'GET',
    schema: BoardBackgroundSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update a specific custom board background */
export async function updateMemberCustomBoardBackground(
  client: Client,
  parameters: UpdateMemberCustomBoardBackground,
  options?: RequestOptions,
): Promise<BoardBackground> {
  const config: SendRequestOptions<BoardBackground> = {
    url: `/members/${parameters.id}/customBoardBackgrounds/${parameters.idBackground}`,
    method: 'PUT',
    searchParams: {
      brightness: parameters.brightness,
      tile: parameters.tile,
    },
    schema: BoardBackgroundSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a specific custom board background */
export async function deleteMemberCustomBoardBackground(
  client: Client,
  parameters: DeleteMemberCustomBoardBackground,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/members/${parameters.id}/customBoardBackgrounds/${parameters.idBackground}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a Member's uploaded custom Emojis */
export function getMemberCustomEmojis(
  client: Client,
  parameters: GetMemberCustomEmojis,
  options?: RequestOptions,
): Collection<CustomEmoji> {
  const config: SendRequestOptions<CustomEmoji[]> = {
    url: `/members/${parameters.id}/customEmoji`,
    method: 'GET',
    schema: z.array(CustomEmojiSchema),
    signal: options?.signal,
  };

  return collection<CustomEmoji>(
    client.sendRequest(config) as Promise<CustomEmoji[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Create a new custom Emoji */
export async function uploadMemberCustomEmoji(
  client: Client,
  parameters: UploadMemberCustomEmoji,
  options?: RequestOptions,
): Promise<CustomEmoji> {
  const config: SendRequestOptions<CustomEmoji> = {
    url: `/members/${parameters.id}/customEmoji`,
    method: 'POST',
    searchParams: {
      file: parameters.file,
      name: parameters.name,
    },
    schema: CustomEmojiSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a Member's custom Emoji */
export function getMemberCustomEmoji<const P extends GetMemberCustomEmoji>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<CustomEmoji, P>> {
  const config: SendRequestOptions<CustomEmoji> = {
    url: `/members/${parameters.id}/customEmoji/${parameters.idEmoji}`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: CustomEmojiSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<CustomEmoji, P>>;
}

/** Get a Member's uploaded stickers */
export function getMemberCustomStickers(
  client: Client,
  parameters: GetMemberCustomStickers,
  options?: RequestOptions,
): Collection<CustomSticker> {
  const config: SendRequestOptions<CustomSticker[]> = {
    url: `/members/${parameters.id}/customStickers`,
    method: 'GET',
    schema: z.array(CustomStickerSchema),
    signal: options?.signal,
  };

  return collection<CustomSticker>(
    client.sendRequest(config) as Promise<CustomSticker[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Upload a new custom sticker */
export async function uploadMemberCustomSticker(
  client: Client,
  parameters: UploadMemberCustomSticker,
  options?: RequestOptions,
): Promise<CustomSticker> {
  const config: SendRequestOptions<CustomSticker> = {
    url: `/members/${parameters.id}/customStickers`,
    method: 'POST',
    searchParams: {
      file: parameters.file,
    },
    schema: CustomStickerSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a Member's custom Sticker */
export function getMemberCustomSticker<const P extends GetMemberCustomSticker>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<CustomSticker, P>> {
  const config: SendRequestOptions<CustomSticker> = {
    url: `/members/${parameters.id}/customStickers/${parameters.idSticker}`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: CustomStickerSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<CustomSticker, P>>;
}

/** Delete a Member's custom Sticker */
export async function deleteMemberCustomSticker(
  client: Client,
  parameters: DeleteMemberCustomSticker,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/members/${parameters.id}/customStickers/${parameters.idSticker}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a member's notifications */
export function getMemberNotifications<const P extends GetMemberNotifications>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Notification, P>> {
  const config: SendRequestOptions<Notification[]> = {
    url: `/members/${parameters.id}/notifications`,
    method: 'GET',
    searchParams: {
      entities: parameters.entities,
      display: parameters.display,
      filter: parameters.filter,
      read_filter: parameters.readFilter,
      fields: parameters.fields,
      limit: parameters.limit,
      page: parameters.page,
      before: parameters.before,
      since: parameters.since,
      memberCreator: parameters.memberCreator,
      memberCreator_fields: parameters.memberCreatorFields,
    },
    schema: z.array(NotificationSchema),
    signal: options?.signal,
  };

  return byId<Selected<Notification, P>>(
    before =>
      client.sendRequest(
        before === undefined
          ? config
          : { ...config, searchParams: { ...config.searchParams, page: undefined, before } },
      ) as Promise<Selected<Notification, P>[]>,
    options?.signal,
  );
}

/** Get a member's Workspaces */
export function getMemberOrganizations<const P extends GetMemberOrganizations>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Organization, P>> {
  const config: SendRequestOptions<Organization[]> = {
    url: `/members/${parameters.id}/organizations`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
      paid_account: parameters.paidAccount,
    },
    schema: z.array(OrganizationSchema),
    signal: options?.signal,
  };

  return collection<Selected<Organization, P>>(
    client.sendRequest(config) as Promise<Selected<Organization, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get a member's Workspaces they have been invited to */
export function getMemberInvitedOrganizations<const P extends GetMemberInvitedOrganizations>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Organization, P>> {
  const config: SendRequestOptions<Organization[]> = {
    url: `/members/${parameters.id}/organizationsInvited`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: z.array(OrganizationSchema),
    signal: options?.signal,
  };

  return collection<Selected<Organization, P>>(
    client.sendRequest(config) as Promise<Selected<Organization, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** List the saved searches of a Member */
export function getMemberSavedSearches(
  client: Client,
  parameters: GetMemberSavedSearches,
  options?: RequestOptions,
): Collection<SavedSearch> {
  const config: SendRequestOptions<SavedSearch[]> = {
    url: `/members/${parameters.id}/savedSearches`,
    method: 'GET',
    schema: z.array(SavedSearchSchema),
    signal: options?.signal,
  };

  return collection<SavedSearch>(
    client.sendRequest(config) as Promise<SavedSearch[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Create a saved search */
export async function createMemberSavedSearch(
  client: Client,
  parameters: CreateMemberSavedSearch,
  options?: RequestOptions,
): Promise<SavedSearch> {
  const config: SendRequestOptions<SavedSearch> = {
    url: `/members/${parameters.id}/savedSearches`,
    method: 'POST',
    searchParams: {
      name: parameters.name,
      query: parameters.query,
      pos: parameters.pos,
    },
    schema: SavedSearchSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a saved search */
export async function getMemberSavedSearch(
  client: Client,
  parameters: GetMemberSavedSearch,
  options?: RequestOptions,
): Promise<SavedSearch> {
  const config: SendRequestOptions<SavedSearch> = {
    url: `/members/${parameters.id}/savedSearches/${parameters.idSearch}`,
    method: 'GET',
    schema: SavedSearchSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update a saved search */
export async function updateMemberSavedSearch(
  client: Client,
  parameters: UpdateMemberSavedSearch,
  options?: RequestOptions,
): Promise<SavedSearch> {
  const config: SendRequestOptions<SavedSearch> = {
    url: `/members/${parameters.id}/savedSearches/${parameters.idSearch}`,
    method: 'PUT',
    searchParams: {
      name: parameters.name,
      query: parameters.query,
      pos: parameters.pos,
    },
    schema: SavedSearchSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a saved search */
export async function deleteMemberSavedSearch(
  client: Client,
  parameters: DeleteMemberSavedSearch,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/members/${parameters.id}/savedSearches/${parameters.idSearch}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** List a members app tokens */
export function getMemberTokens(
  client: Client,
  parameters: GetMemberTokens,
  options?: RequestOptions,
): Collection<Token> {
  const config: SendRequestOptions<Token[]> = {
    url: `/members/${parameters.id}/tokens`,
    method: 'GET',
    searchParams: {
      webhooks: parameters.webhooks,
    },
    schema: z.array(TokenSchema),
    signal: options?.signal,
  };

  return collection<Token>(client.sendRequest(config) as Promise<Token[]>, undefined, undefined, options?.signal);
}

/** Create a new avatar for a member */
export async function uploadMemberAvatar(
  client: Client,
  parameters: UploadMemberAvatar,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/members/${parameters.id}/avatar`,
    method: 'POST',
    searchParams: {
      file: parameters.file,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Dismiss a message */
export async function dismissMemberOneTimeMessage(
  client: Client,
  parameters: DismissMemberOneTimeMessage,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/members/${parameters.id}/oneTimeMessagesDismissed`,
    method: 'POST',
    searchParams: {
      value: aliasValue(parameters, 'message'),
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a member's notification channel settings */
export function getMemberNotificationChannelSettings(
  client: Client,
  parameters: GetMemberNotificationChannelSettings,
  options?: RequestOptions,
): Collection<NotificationChannelSettings> {
  const config: SendRequestOptions<NotificationChannelSettings[]> = {
    url: `/members/${parameters.id}/notificationChannelSettings`,
    method: 'GET',
    schema: z.array(NotificationChannelSettingsSchema),
    signal: options?.signal,
  };

  return collection<NotificationChannelSettings>(
    client.sendRequest(config) as Promise<NotificationChannelSettings[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Update blocked notification keys of Member on a specific channel */
export async function updateMemberNotificationChannelSettings(
  client: Client,
  parameters: UpdateMemberNotificationChannelSettings,
  options?: RequestOptions,
): Promise<NotificationChannelSettings> {
  const config: SendRequestOptions<NotificationChannelSettings> = {
    url: `/members/${parameters.id}/notificationChannelSettings`,
    method: 'PUT',
    body: {
      channel: parameters.channel,
      blockedKeys: parameters.blockedKeys,
    },
    schema: NotificationChannelSettingsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get blocked notification keys of Member on a specific channel */
export async function getMemberNotificationChannelSetting(
  client: Client,
  parameters: GetMemberNotificationChannelSetting,
  options?: RequestOptions,
): Promise<NotificationChannelSettings> {
  const config: SendRequestOptions<NotificationChannelSettings> = {
    url: `/members/${parameters.id}/notificationChannelSettings/${parameters.channel}`,
    method: 'GET',
    schema: NotificationChannelSettingsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update blocked notification keys of Member on a specific channel */
export async function updateMemberNotificationChannelSetting(
  client: Client,
  parameters: UpdateMemberNotificationChannelSetting,
  options?: RequestOptions,
): Promise<NotificationChannelSettings> {
  const config: SendRequestOptions<NotificationChannelSettings> = {
    url: `/members/${parameters.id}/notificationChannelSettings/${parameters.channel}`,
    method: 'PUT',
    body: {
      blockedKeys: parameters.blockedKeys,
    },
    schema: NotificationChannelSettingsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update blocked notification keys of Member on a specific channel */
export async function updateMemberNotificationChannelBlockedKey(
  client: Client,
  parameters: UpdateMemberNotificationChannelBlockedKey,
  options?: RequestOptions,
): Promise<NotificationChannelSettings> {
  const config: SendRequestOptions<NotificationChannelSettings> = {
    url: `/members/${parameters.id}/notificationChannelSettings/${parameters.channel}/${parameters.blockedKeys}`,
    method: 'PUT',
    schema: NotificationChannelSettingsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** @experimental */
export function getMemberPluginData(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return collection(
    client.sendRequest({
      url: '/members/' + parameters.id + '/pluginData',
      method: 'GET',
      schema: z.array(PluginDataSchema),
      signal: options?.signal,
    }),
    undefined,
    undefined,
    options?.signal,
  );
}

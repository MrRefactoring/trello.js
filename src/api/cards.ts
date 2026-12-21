import type { Collection } from '#/core/collection';
import { aliasValue } from '#/core/aliasValue';
import type { Selected } from '#/core/selection';
import { byId, collection } from '#/core/collection';
import { CardSchema, type Card } from '#/models/card';
import { FieldValueSchema, type FieldValue } from '#/models/fieldValue';
import { ActionSchema, type Action } from '#/models/action';
import { AttachmentSchema, type Attachment } from '#/models/attachment';
import { BoardSchema, type Board } from '#/models/board';
import { CheckItemStateSchema, type CheckItemState } from '#/models/checkItemState';
import { ChecklistSchema, type Checklist } from '#/models/checklist';
import { CheckItemSchema, type CheckItem } from '#/models/checkItem';
import { TrelloListSchema, type TrelloList } from '#/models/trelloList';
import { MemberSchema, type Member } from '#/models/member';
import { PluginDataSchema, type PluginData } from '#/models/pluginData';
import { CardStickerSchema, type CardSticker } from '#/models/cardSticker';
import { CustomFieldItemsSchema, type CustomFieldItems } from '#/models/customFieldItems';
import { LabelSchema, type Label } from '#/models/label';
import type { CreateCard } from '#/parameters/createCard';
import type { GetCard } from '#/parameters/getCard';
import type { UpdateCard } from '#/parameters/updateCard';
import type { DeleteCard } from '#/parameters/deleteCard';
import type { GetCardField } from '#/parameters/getCardField';
import type { GetCardActions } from '#/parameters/getCardActions';
import type { GetCardAttachments } from '#/parameters/getCardAttachments';
import type { CreateCardAttachment } from '#/parameters/createCardAttachment';
import type { GetCardAttachment } from '#/parameters/getCardAttachment';
import type { DeleteCardAttachment } from '#/parameters/deleteCardAttachment';
import type { GetCardBoard } from '#/parameters/getCardBoard';
import type { GetCardCheckItemStates } from '#/parameters/getCardCheckItemStates';
import type { GetCardChecklists } from '#/parameters/getCardChecklists';
import type { CreateCardChecklist } from '#/parameters/createCardChecklist';
import type { GetCardCheckItem } from '#/parameters/getCardCheckItem';
import type { UpdateCardCheckItem } from '#/parameters/updateCardCheckItem';
import type { DeleteCardCheckItem } from '#/parameters/deleteCardCheckItem';
import type { GetCardList } from '#/parameters/getCardList';
import type { GetCardMembers } from '#/parameters/getCardMembers';
import type { GetCardMembersVoted } from '#/parameters/getCardMembersVoted';
import type { VoteOnCard } from '#/parameters/voteOnCard';
import type { GetCardPluginData } from '#/parameters/getCardPluginData';
import type { GetCardStickers } from '#/parameters/getCardStickers';
import type { CreateCardSticker } from '#/parameters/createCardSticker';
import type { GetCardSticker } from '#/parameters/getCardSticker';
import type { UpdateCardSticker } from '#/parameters/updateCardSticker';
import type { DeleteCardSticker } from '#/parameters/deleteCardSticker';
import type { UpdateCardComment } from '#/parameters/updateCardComment';
import type { DeleteCardComment } from '#/parameters/deleteCardComment';
import type { UpdateCardCustomFieldItem } from '#/parameters/updateCardCustomFieldItem';
import type { UpdateCardCustomFields } from '#/parameters/updateCardCustomFields';
import type { GetCardCustomFieldItems } from '#/parameters/getCardCustomFieldItems';
import type { CreateCardComment } from '#/parameters/createCardComment';
import type { AddCardLabel } from '#/parameters/addCardLabel';
import type { AddCardMember } from '#/parameters/addCardMember';
import type { CreateCardLabel } from '#/parameters/createCardLabel';
import type { MarkCardNotificationsRead } from '#/parameters/markCardNotificationsRead';
import type { RemoveCardLabel } from '#/parameters/removeCardLabel';
import type { RemoveCardMember } from '#/parameters/removeCardMember';
import type { RemoveCardMemberVote } from '#/parameters/removeCardMemberVote';
import type { UpdateCardChecklistItem } from '#/parameters/updateCardChecklistItem';
import type { RemoveCardChecklist } from '#/parameters/removeCardChecklist';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Create a new card. Query parameters may also be replaced with a JSON request body instead. */
export async function createCard(client: Client, parameters: CreateCard, options?: RequestOptions): Promise<Card> {
  const config: SendRequestOptions<Card> = {
    url: '/cards',
    method: 'POST',
    searchParams: {
      name: parameters.name,
      desc: parameters.desc,
      pos: parameters.pos,
      due: parameters.due,
      start: parameters.start,
      dueComplete: parameters.dueComplete,
      idList: parameters.idList,
      idMembers: parameters.idMembers,
      idLabels: parameters.idLabels,
      urlSource: parameters.urlSource,
      fileSource: parameters.fileSource,
      mimeType: parameters.mimeType,
      idCardSource: parameters.idCardSource,
      keepFromSource: Array.isArray(parameters.keepFromSource)
        ? parameters.keepFromSource.join(',')
        : parameters.keepFromSource,
      address: parameters.address,
      locationName: parameters.locationName,
      coordinates: parameters.coordinates,
      cardRole: parameters.cardRole,
    },
    schema: CardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a card by its ID */
export function getCard<const P extends GetCard>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Card, P>> {
  const config: SendRequestOptions<Card> = {
    url: `/cards/${parameters.id}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      actions: parameters.actions,
      attachments: parameters.attachments,
      attachment_fields: parameters.attachmentFields,
      members: parameters.members,
      member_fields: parameters.memberFields,
      membersVoted: parameters.membersVoted,
      memberVoted_fields: parameters.memberVotedFields,
      checkItemStates: parameters.checkItemStates,
      checklists: parameters.checklists,
      checklist_fields: parameters.checklistFields,
      board: parameters.board,
      board_fields: parameters.boardFields,
      list: parameters.list,
      pluginData: parameters.pluginData,
      stickers: parameters.stickers,
      sticker_fields: parameters.stickerFields,
      customFieldItems: parameters.customFieldItems,
    },
    schema: CardSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Card, P>>;
}

/** Update a card. Query parameters may also be replaced with a JSON request body instead. */
export async function updateCard(client: Client, parameters: UpdateCard, options?: RequestOptions): Promise<Card> {
  const config: SendRequestOptions<Card> = {
    url: `/cards/${parameters.id}`,
    method: 'PUT',
    searchParams: {
      name: parameters.name,
      desc: parameters.desc,
      closed: parameters.closed,
      idMembers: Array.isArray(parameters.idMembers) ? parameters.idMembers.join(',') : parameters.idMembers,
      idAttachmentCover: parameters.idAttachmentCover,
      idList: parameters.idList,
      idLabels: Array.isArray(parameters.idLabels) ? parameters.idLabels.join(',') : parameters.idLabels,
      idBoard: parameters.idBoard,
      pos: parameters.pos,
      due: parameters.due,
      start: parameters.start,
      dueComplete: parameters.dueComplete,
      subscribed: parameters.subscribed,
      address: parameters.address,
      locationName: parameters.locationName,
      coordinates: parameters.coordinates,
      cover: parameters.cover,
    },
    schema: CardSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a Card */
export async function deleteCard(client: Client, parameters: DeleteCard, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific property of a card */
export async function getCardField<T = unknown>(
  client: Client,
  parameters: GetCardField,
  options?: RequestOptions,
): Promise<FieldValue<T>> {
  const config: SendRequestOptions<FieldValue<T>> = {
    url: `/cards/${parameters.id}/${parameters.field}`,
    method: 'GET',
    schema: FieldValueSchema as z.ZodType<FieldValue<T>>,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * List the Actions on a Card. See [Nested
 * Resources](https://developer.atlassian.com/cloud/trello/guides/rest-api/nested-resources/) for more information.
 */
export function getCardActions<const P extends GetCardActions>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Action, P>> {
  const config: SendRequestOptions<Action[]> = {
    url: `/cards/${parameters.id}/actions`,
    method: 'GET',
    searchParams: {
      filter: parameters.filter,
      page: parameters.page,
      fields: parameters.fields,
      format: parameters.format,
      idModels: parameters.idModels,
      limit: parameters.limit,
      member: parameters.member,
      member_fields: parameters.memberFields,
      memberCreator: parameters.memberCreator,
      memberCreator_fields: parameters.memberCreatorFields,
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

/** List the attachments on a card */
export function getCardAttachments<const P extends GetCardAttachments>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Attachment, P>> {
  const config: SendRequestOptions<Attachment[]> = {
    url: `/cards/${parameters.id}/attachments`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      filter: parameters.filter,
    },
    schema: z.array(AttachmentSchema),
    signal: options?.signal,
  };

  return collection<Selected<Attachment, P>>(
    client.sendRequest(config) as Promise<Selected<Attachment, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/**
 * Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to
 * remix the project in order to view it.
 */
export async function createCardAttachment(
  client: Client,
  parameters: CreateCardAttachment,
  options?: RequestOptions,
): Promise<Attachment> {
  const config: SendRequestOptions<Attachment> = {
    url: `/cards/${parameters.id}/attachments`,
    method: 'POST',
    searchParams: {
      name: parameters.name,
      file: parameters.file,
      mimeType: parameters.mimeType,
      url: parameters.url,
      setCover: parameters.setCover,
    },
    schema: AttachmentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific Attachment on a Card. */
export function getCardAttachment<const P extends GetCardAttachment>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Attachment, P>> {
  const config: SendRequestOptions<Attachment> = {
    url: `/cards/${parameters.id}/attachments/${parameters.idAttachment}`,
    method: 'GET',
    searchParams: {
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: AttachmentSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Attachment, P>>;
}

/** Delete an Attachment */
export async function deleteCardAttachment(
  client: Client,
  parameters: DeleteCardAttachment,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/attachments/${parameters.idAttachment}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the board a card is on */
export function getCardBoard<const P extends GetCardBoard>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Board, P>> {
  const config: SendRequestOptions<Board> = {
    url: `/cards/${parameters.id}/board`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: BoardSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Board, P>>;
}

/** Get the completed checklist items on a card */
export function getCardCheckItemStates<const P extends GetCardCheckItemStates>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<CheckItemState, P>> {
  const config: SendRequestOptions<CheckItemState[]> = {
    url: `/cards/${parameters.id}/checkItemStates`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: z.array(CheckItemStateSchema),
    signal: options?.signal,
  };

  return collection<Selected<CheckItemState, P>>(
    client.sendRequest(config) as Promise<Selected<CheckItemState, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get the checklists on a card */
export function getCardChecklists<const P extends GetCardChecklists>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Checklist, P>> {
  const config: SendRequestOptions<Checklist[]> = {
    url: `/cards/${parameters.id}/checklists`,
    method: 'GET',
    searchParams: {
      checkItems: parameters.checkItems,
      checkItem_fields: Array.isArray(parameters.checkItemFields)
        ? parameters.checkItemFields.join(',')
        : parameters.checkItemFields,
      filter: parameters.filter,
      fields: Array.isArray(parameters.fields) ? parameters.fields.join(',') : parameters.fields,
    },
    schema: z.array(ChecklistSchema),
    signal: options?.signal,
  };

  return collection<Selected<Checklist, P>>(
    client.sendRequest(config) as Promise<Selected<Checklist, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Create a new checklist on a card */
export async function createCardChecklist(
  client: Client,
  parameters: CreateCardChecklist,
  options?: RequestOptions,
): Promise<Checklist> {
  const config: SendRequestOptions<Checklist> = {
    url: `/cards/${parameters.id}/checklists`,
    method: 'POST',
    searchParams: {
      name: parameters.name,
      idChecklistSource: parameters.idChecklistSource,
      pos: parameters.pos,
    },
    schema: ChecklistSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific checkItem on a card */
export function getCardCheckItem<const P extends GetCardCheckItem>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<CheckItem, P>> {
  const config: SendRequestOptions<CheckItem> = {
    url: `/cards/${parameters.id}/checkItem/${parameters.idCheckItem}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: CheckItemSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<CheckItem, P>>;
}

/** Update an item in a checklist on a card. */
export async function updateCardCheckItem(
  client: Client,
  parameters: UpdateCardCheckItem,
  options?: RequestOptions,
): Promise<CheckItem> {
  const config: SendRequestOptions<CheckItem> = {
    url: `/cards/${parameters.id}/checkItem/${parameters.idCheckItem}`,
    method: 'PUT',
    searchParams: {
      name: parameters.name,
      state: parameters.state,
      idChecklist: parameters.idChecklist,
      pos: parameters.pos,
      due: parameters.due,
      dueReminder: parameters.dueReminder,
      idMember: parameters.idMember,
    },
    schema: CheckItemSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a checklist item */
export async function deleteCardCheckItem(
  client: Client,
  parameters: DeleteCardCheckItem,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/checkItem/${parameters.idCheckItem}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the list a card is in */
export function getCardList<const P extends GetCardList>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<TrelloList, P>> {
  const config: SendRequestOptions<TrelloList> = {
    url: `/cards/${parameters.id}/list`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: TrelloListSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<TrelloList, P>>;
}

/** Get the members on a card */
export function getCardMembers<const P extends GetCardMembers>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Member, P>> {
  const config: SendRequestOptions<Member[]> = {
    url: `/cards/${parameters.id}/members`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: z.array(MemberSchema),
    signal: options?.signal,
  };

  return collection<Selected<Member, P>>(
    client.sendRequest(config) as Promise<Selected<Member, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get the members who have voted on a card */
export function getCardMembersVoted<const P extends GetCardMembersVoted>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<Member, P>> {
  const config: SendRequestOptions<Member[]> = {
    url: `/cards/${parameters.id}/membersVoted`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: z.array(MemberSchema),
    signal: options?.signal,
  };

  return collection<Selected<Member, P>>(
    client.sendRequest(config) as Promise<Selected<Member, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Vote on the card for a given member. */
export async function voteOnCard(client: Client, parameters: VoteOnCard, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/membersVoted`,
    method: 'POST',
    searchParams: {
      value: aliasValue(parameters, 'idMember'),
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get any shared pluginData on a card. */
export function getCardPluginData(
  client: Client,
  parameters: GetCardPluginData,
  options?: RequestOptions,
): Collection<PluginData> {
  const config: SendRequestOptions<PluginData[]> = {
    url: `/cards/${parameters.id}/pluginData`,
    method: 'GET',
    schema: z.array(PluginDataSchema),
    signal: options?.signal,
  };

  return collection<PluginData>(
    client.sendRequest(config) as Promise<PluginData[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Get the stickers on a card */
export function getCardStickers<const P extends GetCardStickers>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Collection<Selected<CardSticker, P>> {
  const config: SendRequestOptions<CardSticker[]> = {
    url: `/cards/${parameters.id}/stickers`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: z.array(CardStickerSchema),
    signal: options?.signal,
  };

  return collection<Selected<CardSticker, P>>(
    client.sendRequest(config) as Promise<Selected<CardSticker, P>[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Add a sticker to a card */
export async function createCardSticker(
  client: Client,
  parameters: CreateCardSticker,
  options?: RequestOptions,
): Promise<CardSticker> {
  const config: SendRequestOptions<CardSticker> = {
    url: `/cards/${parameters.id}/stickers`,
    method: 'POST',
    searchParams: {
      image: parameters.image,
      top: parameters.top,
      left: parameters.left,
      zIndex: parameters.zIndex,
      rotate: parameters.rotate,
    },
    schema: CardStickerSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a specific sticker on a card */
export function getCardSticker<const P extends GetCardSticker>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<CardSticker, P>> {
  const config: SendRequestOptions<CardSticker> = {
    url: `/cards/${parameters.id}/stickers/${parameters.idSticker}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: CardStickerSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<CardSticker, P>>;
}

/** Update a sticker on a card */
export async function updateCardSticker(
  client: Client,
  parameters: UpdateCardSticker,
  options?: RequestOptions,
): Promise<CardSticker> {
  const config: SendRequestOptions<CardSticker> = {
    url: `/cards/${parameters.id}/stickers/${parameters.idSticker}`,
    method: 'PUT',
    searchParams: {
      top: parameters.top,
      left: parameters.left,
      zIndex: parameters.zIndex,
      rotate: parameters.rotate,
    },
    schema: CardStickerSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Remove a sticker from the card */
export async function deleteCardSticker(
  client: Client,
  parameters: DeleteCardSticker,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/stickers/${parameters.idSticker}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update an existing comment */
export async function updateCardComment(
  client: Client,
  parameters: UpdateCardComment,
  options?: RequestOptions,
): Promise<Action> {
  const config: SendRequestOptions<Action> = {
    url: `/cards/${parameters.id}/actions/${parameters.idAction}/comments`,
    method: 'PUT',
    searchParams: {
      text: parameters.text,
    },
    schema: ActionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a comment */
export async function deleteCardComment(
  client: Client,
  parameters: DeleteCardComment,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/actions/${parameters.idAction}/comments`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Setting, updating, and removing the value for a Custom Field on a card. For more details on updating custom fields
 * check out the [Getting Started With Custom
 * Fields](https://developer.atlassian.com/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)
 */
export async function updateCardCustomFieldItem(
  client: Client,
  parameters: UpdateCardCustomFieldItem,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.idCard}/customField/${parameters.idCustomField}/item`,
    method: 'PUT',
    body: parameters.body,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Setting, updating, and removing the values for multiple Custom Fields on a card. For more details on updating custom
 * fields check out the [Getting Started With Custom
 * Fields](https://developer.atlassian.com/cloud/trello/guides/rest-api/getting-started-with-custom-fields/)
 */
export async function updateCardCustomFields(
  client: Client,
  parameters: UpdateCardCustomFields,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.idCard}/customFields`,
    method: 'PUT',
    body: {
      customFieldItems: parameters.customFieldItems,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the custom field items for a card. */
export function getCardCustomFieldItems(
  client: Client,
  parameters: GetCardCustomFieldItems,
  options?: RequestOptions,
): Collection<CustomFieldItems> {
  const config: SendRequestOptions<CustomFieldItems[]> = {
    url: `/cards/${parameters.id}/customFieldItems`,
    method: 'GET',
    schema: z.array(CustomFieldItemsSchema),
    signal: options?.signal,
  };

  return collection<CustomFieldItems>(
    client.sendRequest(config) as Promise<CustomFieldItems[]>,
    undefined,
    undefined,
    options?.signal,
  );
}

/** Add a new comment to a card */
export async function createCardComment(
  client: Client,
  parameters: CreateCardComment,
  options?: RequestOptions,
): Promise<Action> {
  const config: SendRequestOptions<Action> = {
    url: `/cards/${parameters.id}/actions/comments`,
    method: 'POST',
    searchParams: {
      text: parameters.text,
    },
    schema: ActionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Add a label to a card */
export async function addCardLabel(client: Client, parameters: AddCardLabel, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/idLabels`,
    method: 'POST',
    searchParams: {
      value: aliasValue(parameters, 'idLabel'),
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Add a member to a card */
export async function addCardMember(
  client: Client,
  parameters: AddCardMember,
  options?: RequestOptions,
): Promise<Member[]> {
  const config: SendRequestOptions<Member[]> = {
    url: `/cards/${parameters.id}/idMembers`,
    method: 'POST',
    searchParams: {
      value: aliasValue(parameters, 'idMember'),
    },
    schema: z.array(MemberSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Create a new label for the board and add it to the given card. */
export async function createCardLabel(
  client: Client,
  parameters: CreateCardLabel,
  options?: RequestOptions,
): Promise<Label> {
  const config: SendRequestOptions<Label> = {
    url: `/cards/${parameters.id}/labels`,
    method: 'POST',
    searchParams: {
      color: parameters.color,
      name: parameters.name,
    },
    schema: LabelSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Mark notifications about this card as read */
export async function markCardNotificationsRead(
  client: Client,
  parameters: MarkCardNotificationsRead,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/markAssociatedNotificationsRead`,
    method: 'POST',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Remove a label from a card */
export async function removeCardLabel(
  client: Client,
  parameters: RemoveCardLabel,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/idLabels/${parameters.idLabel}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Remove a member from a card */
export async function removeCardMember(
  client: Client,
  parameters: RemoveCardMember,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/idMembers/${parameters.idMember}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Remove a member's vote from a card */
export async function removeCardMemberVote(
  client: Client,
  parameters: RemoveCardMemberVote,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/membersVoted/${parameters.idMember}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update an item in a checklist on a card. */
export async function updateCardChecklistItem(
  client: Client,
  parameters: UpdateCardChecklistItem,
  options?: RequestOptions,
): Promise<CheckItem> {
  const config: SendRequestOptions<CheckItem> = {
    url: `/cards/${parameters.idCard}/checklist/${parameters.idChecklist}/checkItem/${parameters.idCheckItem}`,
    method: 'PUT',
    searchParams: {
      pos: parameters.pos,
    },
    schema: CheckItemSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a checklist from a card */
export async function removeCardChecklist(
  client: Client,
  parameters: RemoveCardChecklist,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/cards/${parameters.id}/checklists/${parameters.idChecklist}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export function moveCard(
  client: Client,
  parameters: { id: string; idList: string; idBoard?: string; pos?: number | 'top' | 'bottom' },
  options?: RequestOptions,
) {
  return updateCard(client, { ...parameters }, options);
}

export function completeCard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateCard(client, { ...parameters, dueComplete: true }, options);
}

export function reopenCard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateCard(client, { ...parameters, dueComplete: false }, options);
}

export function completeCardCheckItem(
  client: Client,
  parameters: { id: string; idCheckItem: string },
  options?: RequestOptions,
) {
  return updateCardCheckItem(client, { ...parameters, state: 'complete' }, options);
}

export function reopenCardCheckItem(
  client: Client,
  parameters: { id: string; idCheckItem: string },
  options?: RequestOptions,
) {
  return updateCardCheckItem(client, { ...parameters, state: 'incomplete' }, options);
}

export function assignCardCheckItem(
  client: Client,
  parameters: { id: string; idCheckItem: string; idMember: string },
  options?: RequestOptions,
) {
  return updateCardCheckItem(client, { ...parameters }, options);
}

export function unassignCardCheckItem(
  client: Client,
  parameters: { id: string; idCheckItem: string },
  options?: RequestOptions,
) {
  return updateCardCheckItem(client, { ...parameters, idMember: 'null' }, options);
}

export function archiveCard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateCard(client, { ...parameters, closed: true }, options);
}

export function restoreCard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateCard(client, { ...parameters, closed: false }, options);
}

export function subscribeToCard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateCard(client, { ...parameters, subscribed: true }, options);
}

export function unsubscribeFromCard(client: Client, parameters: { id: string }, options?: RequestOptions) {
  return updateCard(client, { ...parameters, subscribed: false }, options);
}

/** @experimental */
export function updateCardAttachment(
  client: Client,
  parameters: { id: string; idAttachment: string } & ({ name: string; url?: string } | { name?: string; url: string }),
  options?: RequestOptions,
) {
  const { id, idAttachment, ...searchParams } = parameters;

  return client.sendRequest({
    url: '/cards/' + id + '/attachments/' + idAttachment,
    method: 'PUT',
    searchParams,
    schema: AttachmentSchema,
    signal: options?.signal,
  });
}

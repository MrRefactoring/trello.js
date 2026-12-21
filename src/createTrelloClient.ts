import type * as Params from '#/parameters';
import { type ClientConfig, type Client, type RequestOptions, createClient } from '#/core';
import * as actions from '#/api/actions';
import { createBatchRunner } from '#/batchRunner';
import * as boards from '#/api/boards';
import * as cards from '#/api/cards';
import * as checklists from '#/api/checklists';
import * as customFields from '#/api/customFields';
import * as emoji from '#/api/emoji';
import * as enterprises from '#/api/enterprises';
import * as labels from '#/api/labels';
import * as lists from '#/api/lists';
import * as members from '#/api/members';
import * as notifications from '#/api/notifications';
import * as organizations from '#/api/organizations';
import * as plugins from '#/api/plugins';
import * as search from '#/api/search';
import * as tokens from '#/api/tokens';
import * as webhooks from '#/api/webhooks';
import type {
  UpdateAction,
  DeleteAction,
  GetActionField,
  UpdateActionText,
  CreateActionReaction,
  GetActionReaction,
  DeleteActionReaction,
  UpdateBoard,
  DeleteBoard,
  GetBoardField,
  CreateBoardLabel,
  CreateBoardList,
  InviteBoardMember,
  UpdateBoardMember,
  RemoveBoardMember,
  UpdateBoardMembership,
  UpdateBoardEmailPosition,
  UpdateBoardEmailList,
  UpdateBoardShowSidebar,
  UpdateBoardShowSidebarActivity,
  UpdateBoardShowSidebarBoardActions,
  UpdateBoardShowSidebarMembers,
  CreateBoard,
  GenerateBoardCalendarKey,
  GenerateBoardEmailKey,
  AddBoardTag,
  MarkBoardAsViewed,
  EnableBoardPlugin,
  DisableBoardPlugin,
  CreateBoardExport,
  GetBoardExport,
  DeleteBoardExport,
  DownloadBoardExport,
  GetBoardMostRecentExport,
  CreateCard,
  UpdateCard,
  DeleteCard,
  GetCardField,
  CreateCardAttachment,
  DeleteCardAttachment,
  CreateCardChecklist,
  UpdateCardCheckItem,
  DeleteCardCheckItem,
  VoteOnCard,
  CreateCardSticker,
  UpdateCardSticker,
  DeleteCardSticker,
  UpdateCardComment,
  DeleteCardComment,
  UpdateCardCustomFieldItem,
  UpdateCardCustomFields,
  CreateCardComment,
  AddCardLabel,
  AddCardMember,
  CreateCardLabel,
  MarkCardNotificationsRead,
  RemoveCardLabel,
  RemoveCardMember,
  RemoveCardMemberVote,
  UpdateCardChecklistItem,
  RemoveCardChecklist,
  CreateChecklist,
  UpdateChecklist,
  DeleteChecklist,
  GetChecklistField,
  UpdateChecklistField,
  CreateChecklistItem,
  DeleteChecklistItem,
  CreateCustomField,
  GetCustomField,
  UpdateCustomField,
  DeleteCustomField,
  CreateCustomFieldOption,
  GetCustomFieldOption,
  DeleteCustomFieldOption,
  GetEmoji,
  GetEnterpriseSignUpUrl,
  GetEnterpriseTransferrableOrganization,
  UpdateEnterpriseJoinRequests,
  CreateEnterpriseToken,
  AddEnterpriseOrganization,
  UpdateEnterpriseMemberLicensed,
  DeactivateEnterpriseMember,
  AddEnterpriseAdmin,
  RemoveEnterpriseAdmin,
  RemoveEnterpriseOrganization,
  UpdateLabel,
  DeleteLabel,
  UpdateLabelField,
  CreateLabel,
  UpdateList,
  CreateList,
  ArchiveAllListCards,
  MoveAllListCards,
  ArchiveList,
  MoveListToBoard,
  UpdateListField,
  UpdateMember,
  GetMemberField,
  CreateMemberBoardBackground,
  UpdateMemberBoardBackground,
  DeleteMemberBoardBackground,
  StarBoard,
  GetMemberBoardStar,
  UpdateMemberBoardStar,
  UnstarBoard,
  CreateMemberCustomBoardBackground,
  GetMemberCustomBoardBackground,
  UpdateMemberCustomBoardBackground,
  DeleteMemberCustomBoardBackground,
  UploadMemberCustomEmoji,
  UploadMemberCustomSticker,
  DeleteMemberCustomSticker,
  CreateMemberSavedSearch,
  GetMemberSavedSearch,
  UpdateMemberSavedSearch,
  DeleteMemberSavedSearch,
  UploadMemberAvatar,
  DismissMemberOneTimeMessage,
  UpdateMemberNotificationChannelSettings,
  GetMemberNotificationChannelSetting,
  UpdateMemberNotificationChannelSetting,
  UpdateMemberNotificationChannelBlockedKey,
  UpdateNotification,
  GetNotificationField,
  MarkAllNotificationsRead,
  UpdateNotificationUnreadStatus,
  CreateOrganization,
  GetOrganization,
  UpdateOrganization,
  DeleteOrganization,
  GetOrganizationField,
  CreateOrganizationExport,
  UpdateOrganizationMembers,
  GetOrganizationMembership,
  CreateOrganizationTag,
  UpdateOrganizationMember,
  RemoveOrganizationMember,
  DeactivateOrganizationMember,
  UploadOrganizationLogo,
  DeleteOrganizationLogo,
  RemoveOrganizationMemberFromAllBoards,
  DeleteOrganizationAssociatedDomain,
  DeleteOrganizationInviteRestriction,
  DeleteOrganizationTag,
  GetOrganizationNewBillableGuests,
  GetPlugin,
  UpdatePlugin,
  CreatePluginListing,
  GetPluginMemberPrivacyCompliance,
  UpdatePluginListing,
  CreateTokenWebhook,
  GetTokenWebhook,
  UpdateTokenWebhook,
  DeleteTokenWebhook,
  DeleteToken,
  CreateWebhook,
  GetWebhook,
  UpdateWebhook,
  DeleteWebhook,
  GetWebhookField,
} from '#/parameters';
import type {
  Action,
  FieldValue,
  Board,
  Card,
  TrelloList,
  Member,
  Organization,
  Reaction,
  Memberships,
  BoardStars,
  Checklist,
  CustomField,
  Label,
  BoardMembersResult,
  BoardMyPrefs,
  Tag,
  Plugin,
  Export,
  Attachment,
  CheckItem,
  CardSticker,
  CustomFieldOption,
  Emoji,
  GetEnterpriseSignUpUrl as GetEnterpriseSignUpUrlModel,
  TransferrableOrganization,
  APIToken,
  BoardBackground,
  CustomEmoji,
  CustomSticker,
  Notification,
  SavedSearch,
  NotificationChannelSettings,
  PluginListing,
  Webhook,
} from '#/models';

export type BatchNamespace = ReturnType<typeof createBatchRunner>;

export function createTrelloClient(clientConfig: ClientConfig | Client) {
  const client = createClient(clientConfig);

  return {
    actions: {
      getAction: <const P extends Params.GetAction>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getAction<P>> => actions.getAction(client, parameters, options),
      updateAction: (parameters: UpdateAction, options?: RequestOptions): Promise<Action> =>
        actions.updateAction(client, parameters, options),
      deleteAction: (parameters: DeleteAction, options?: RequestOptions): Promise<void> =>
        actions.deleteAction(client, parameters, options),
      getActionField: <T = unknown>(parameters: GetActionField, options?: RequestOptions): Promise<FieldValue<T>> =>
        actions.getActionField<T>(client, parameters, options),
      getActionBoard: <const P extends Params.GetActionBoard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionBoard<P>> => actions.getActionBoard(client, parameters, options),
      getActionCard: <const P extends Params.GetActionCard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionCard<P>> => actions.getActionCard(client, parameters, options),
      getActionList: <const P extends Params.GetActionList>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionList<P>> => actions.getActionList(client, parameters, options),
      getActionMember: <const P extends Params.GetActionMember>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionMember<P>> => actions.getActionMember(client, parameters, options),
      getActionCreator: <const P extends Params.GetActionCreator>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionCreator<P>> => actions.getActionCreator(client, parameters, options),
      getActionOrganization: <const P extends Params.GetActionOrganization>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionOrganization<P>> =>
        actions.getActionOrganization(client, parameters, options),
      updateActionText: (parameters: UpdateActionText, options?: RequestOptions): Promise<Action> =>
        actions.updateActionText(client, parameters, options),
      getActionReactions: (
        parameters: Params.GetActionReactions,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionReactions> => actions.getActionReactions(client, parameters, options),
      createActionReaction: (parameters: CreateActionReaction, options?: RequestOptions): Promise<Reaction> =>
        actions.createActionReaction(client, parameters, options),
      getActionReaction: (parameters: GetActionReaction, options?: RequestOptions): Promise<Reaction> =>
        actions.getActionReaction(client, parameters, options),
      deleteActionReaction: (parameters: DeleteActionReaction, options?: RequestOptions): Promise<void> =>
        actions.deleteActionReaction(client, parameters, options),
      getActionReactionSummary: (
        parameters: Params.GetActionReactionSummary,
        options?: RequestOptions,
      ): ReturnType<typeof actions.getActionReactionSummary> =>
        actions.getActionReactionSummary(client, parameters, options),
    },
    batch: createBatchRunner(client),
    boards: {
      moveBoardToOrganization: (
        parameters: { id: string; idOrganization: string },
        options?: RequestOptions,
      ): ReturnType<typeof boards.moveBoardToOrganization> =>
        boards.moveBoardToOrganization(client, parameters, options),

      archiveBoard: (parameters: { id: string }, options?: RequestOptions): ReturnType<typeof boards.archiveBoard> =>
        boards.archiveBoard(client, parameters, options),

      restoreBoard: (parameters: { id: string }, options?: RequestOptions): ReturnType<typeof boards.restoreBoard> =>
        boards.restoreBoard(client, parameters, options),

      subscribeToBoard: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof boards.subscribeToBoard> => boards.subscribeToBoard(client, parameters, options),

      unsubscribeFromBoard: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof boards.unsubscribeFromBoard> => boards.unsubscribeFromBoard(client, parameters, options),
      /** @experimental */
      getBoardPluginData: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardPluginData> => boards.getBoardPluginData(client, parameters, options),

      getBoardMemberships: <const P extends Params.GetBoardMemberships>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardMemberships<P>> => boards.getBoardMemberships(client, parameters, options),
      getBoard: <const P extends Params.GetBoard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoard<P>> => boards.getBoard(client, parameters, options),
      updateBoard: (parameters: UpdateBoard, options?: RequestOptions): Promise<Board> =>
        boards.updateBoard(client, parameters, options),
      deleteBoard: (parameters: DeleteBoard, options?: RequestOptions): Promise<void> =>
        boards.deleteBoard(client, parameters, options),
      getBoardField: <T = unknown>(parameters: GetBoardField, options?: RequestOptions): Promise<FieldValue<T>> =>
        boards.getBoardField<T>(client, parameters, options),
      getBoardActions: <const P extends Params.GetBoardActions>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardActions<P>> => boards.getBoardActions(client, parameters, options),
      getBoardStars: (
        parameters: Params.GetBoardStars,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardStars> => boards.getBoardStars(client, parameters, options),
      getBoardChecklists: (
        parameters: Params.GetBoardChecklists,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardChecklists> => boards.getBoardChecklists(client, parameters, options),
      getBoardCards: <const P extends Params.GetBoardCards>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardCards<P>> => boards.getBoardCards(client, parameters, options),
      getBoardCardsByFilter: <const P extends Params.GetBoardCardsByFilter>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardCardsByFilter<P>> =>
        boards.getBoardCardsByFilter(client, parameters, options),
      getBoardCustomFields: (
        parameters: Params.GetBoardCustomFields,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardCustomFields> => boards.getBoardCustomFields(client, parameters, options),
      getBoardLabels: <const P extends Params.GetBoardLabels>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardLabels<P>> => boards.getBoardLabels(client, parameters, options),
      createBoardLabel: (parameters: CreateBoardLabel, options?: RequestOptions): Promise<Label> =>
        boards.createBoardLabel(client, parameters, options),
      getBoardLists: <const P extends Params.GetBoardLists>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardLists<P>> => boards.getBoardLists(client, parameters, options),
      createBoardList: (parameters: CreateBoardList, options?: RequestOptions): Promise<TrelloList> =>
        boards.createBoardList(client, parameters, options),
      getBoardListsByFilter: (
        parameters: Params.GetBoardListsByFilter,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardListsByFilter> => boards.getBoardListsByFilter(client, parameters, options),
      getBoardMembers: (
        parameters: Params.GetBoardMembers,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardMembers> => boards.getBoardMembers(client, parameters, options),
      inviteBoardMember: (parameters: InviteBoardMember, options?: RequestOptions): Promise<BoardMembersResult> =>
        boards.inviteBoardMember(client, parameters, options),
      updateBoardMember: (parameters: UpdateBoardMember, options?: RequestOptions): Promise<BoardMembersResult> =>
        boards.updateBoardMember(client, parameters, options),
      removeBoardMember: (parameters: RemoveBoardMember, options?: RequestOptions): Promise<void> =>
        boards.removeBoardMember(client, parameters, options),
      updateBoardMembership: (parameters: UpdateBoardMembership, options?: RequestOptions): Promise<Memberships> =>
        boards.updateBoardMembership(client, parameters, options),
      updateBoardEmailPosition: (
        parameters: UpdateBoardEmailPosition,
        options?: RequestOptions,
      ): Promise<BoardMyPrefs> => boards.updateBoardEmailPosition(client, parameters, options),
      updateBoardEmailList: (parameters: UpdateBoardEmailList, options?: RequestOptions): Promise<BoardMyPrefs> =>
        boards.updateBoardEmailList(client, parameters, options),
      updateBoardShowSidebar: (parameters: UpdateBoardShowSidebar, options?: RequestOptions): Promise<BoardMyPrefs> =>
        boards.updateBoardShowSidebar(client, parameters, options),
      updateBoardShowSidebarActivity: (
        parameters: UpdateBoardShowSidebarActivity,
        options?: RequestOptions,
      ): Promise<BoardMyPrefs> => boards.updateBoardShowSidebarActivity(client, parameters, options),
      updateBoardShowSidebarBoardActions: (
        parameters: UpdateBoardShowSidebarBoardActions,
        options?: RequestOptions,
      ): Promise<BoardMyPrefs> => boards.updateBoardShowSidebarBoardActions(client, parameters, options),
      updateBoardShowSidebarMembers: (
        parameters: UpdateBoardShowSidebarMembers,
        options?: RequestOptions,
      ): Promise<BoardMyPrefs> => boards.updateBoardShowSidebarMembers(client, parameters, options),
      createBoard: (parameters: CreateBoard, options?: RequestOptions): Promise<Board> =>
        boards.createBoard(client, parameters, options),
      generateBoardCalendarKey: (parameters: GenerateBoardCalendarKey, options?: RequestOptions): Promise<Board> =>
        boards.generateBoardCalendarKey(client, parameters, options),
      generateBoardEmailKey: (parameters: GenerateBoardEmailKey, options?: RequestOptions): Promise<Board> =>
        boards.generateBoardEmailKey(client, parameters, options),
      addBoardTag: (parameters: AddBoardTag, options?: RequestOptions): Promise<Tag> =>
        boards.addBoardTag(client, parameters, options),
      markBoardAsViewed: (parameters: MarkBoardAsViewed, options?: RequestOptions): Promise<Board> =>
        boards.markBoardAsViewed(client, parameters, options),
      getBoardPlugins: (
        parameters: Params.GetBoardPlugins,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardPlugins> => boards.getBoardPlugins(client, parameters, options),
      enableBoardPlugin: (parameters: EnableBoardPlugin, options?: RequestOptions): Promise<Plugin> =>
        boards.enableBoardPlugin(client, parameters, options),
      disableBoardPlugin: (parameters: DisableBoardPlugin, options?: RequestOptions): Promise<void> =>
        boards.disableBoardPlugin(client, parameters, options),
      getBoardPowerUps: (
        parameters: Params.GetBoardPowerUps,
        options?: RequestOptions,
      ): ReturnType<typeof boards.getBoardPowerUps> => boards.getBoardPowerUps(client, parameters, options),
      createBoardExport: (parameters: CreateBoardExport, options?: RequestOptions): Promise<Export> =>
        boards.createBoardExport(client, parameters, options),
      getBoardExport: (parameters: GetBoardExport, options?: RequestOptions): Promise<Export> =>
        boards.getBoardExport(client, parameters, options),
      deleteBoardExport: (parameters: DeleteBoardExport, options?: RequestOptions): Promise<void> =>
        boards.deleteBoardExport(client, parameters, options),
      downloadBoardExport: (parameters: DownloadBoardExport, options?: RequestOptions): Promise<unknown> =>
        boards.downloadBoardExport(client, parameters, options),
      getBoardMostRecentExport: (parameters: GetBoardMostRecentExport, options?: RequestOptions): Promise<Export> =>
        boards.getBoardMostRecentExport(client, parameters, options),
    },
    cards: {
      moveCard: (
        parameters: { id: string; idList: string; idBoard?: string; pos?: number | 'top' | 'bottom' },
        options?: RequestOptions,
      ): ReturnType<typeof cards.moveCard> => cards.moveCard(client, parameters, options),

      completeCard: (parameters: { id: string }, options?: RequestOptions): ReturnType<typeof cards.completeCard> =>
        cards.completeCard(client, parameters, options),

      reopenCard: (parameters: { id: string }, options?: RequestOptions): ReturnType<typeof cards.reopenCard> =>
        cards.reopenCard(client, parameters, options),

      completeCardCheckItem: (
        parameters: { id: string; idCheckItem: string },
        options?: RequestOptions,
      ): ReturnType<typeof cards.completeCardCheckItem> => cards.completeCardCheckItem(client, parameters, options),

      reopenCardCheckItem: (
        parameters: { id: string; idCheckItem: string },
        options?: RequestOptions,
      ): ReturnType<typeof cards.reopenCardCheckItem> => cards.reopenCardCheckItem(client, parameters, options),

      assignCardCheckItem: (
        parameters: { id: string; idCheckItem: string; idMember: string },
        options?: RequestOptions,
      ): ReturnType<typeof cards.assignCardCheckItem> => cards.assignCardCheckItem(client, parameters, options),

      unassignCardCheckItem: (
        parameters: { id: string; idCheckItem: string },
        options?: RequestOptions,
      ): ReturnType<typeof cards.unassignCardCheckItem> => cards.unassignCardCheckItem(client, parameters, options),

      archiveCard: (parameters: { id: string }, options?: RequestOptions): ReturnType<typeof cards.archiveCard> =>
        cards.archiveCard(client, parameters, options),

      restoreCard: (parameters: { id: string }, options?: RequestOptions): ReturnType<typeof cards.restoreCard> =>
        cards.restoreCard(client, parameters, options),

      subscribeToCard: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof cards.subscribeToCard> => cards.subscribeToCard(client, parameters, options),

      unsubscribeFromCard: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof cards.unsubscribeFromCard> => cards.unsubscribeFromCard(client, parameters, options),
      /** @experimental */
      updateCardAttachment: (
        parameters: { id: string; idAttachment: string } & (
          { name: string; url?: string } | { name?: string; url: string }
        ),
        options?: RequestOptions,
      ): ReturnType<typeof cards.updateCardAttachment> => cards.updateCardAttachment(client, parameters, options),

      createCard: (parameters: CreateCard, options?: RequestOptions): Promise<Card> =>
        cards.createCard(client, parameters, options),
      getCard: <const P extends Params.GetCard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCard<P>> => cards.getCard(client, parameters, options),
      updateCard: (parameters: UpdateCard, options?: RequestOptions): Promise<Card> =>
        cards.updateCard(client, parameters, options),
      deleteCard: (parameters: DeleteCard, options?: RequestOptions): Promise<void> =>
        cards.deleteCard(client, parameters, options),
      getCardField: <T = unknown>(parameters: GetCardField, options?: RequestOptions): Promise<FieldValue<T>> =>
        cards.getCardField<T>(client, parameters, options),
      getCardActions: <const P extends Params.GetCardActions>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardActions<P>> => cards.getCardActions(client, parameters, options),
      getCardAttachments: <const P extends Params.GetCardAttachments>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardAttachments<P>> => cards.getCardAttachments(client, parameters, options),
      createCardAttachment: (parameters: CreateCardAttachment, options?: RequestOptions): Promise<Attachment> =>
        cards.createCardAttachment(client, parameters, options),
      getCardAttachment: <const P extends Params.GetCardAttachment>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardAttachment<P>> => cards.getCardAttachment(client, parameters, options),
      deleteCardAttachment: (parameters: DeleteCardAttachment, options?: RequestOptions): Promise<void> =>
        cards.deleteCardAttachment(client, parameters, options),
      getCardBoard: <const P extends Params.GetCardBoard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardBoard<P>> => cards.getCardBoard(client, parameters, options),
      getCardCheckItemStates: <const P extends Params.GetCardCheckItemStates>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardCheckItemStates<P>> =>
        cards.getCardCheckItemStates(client, parameters, options),
      getCardChecklists: <const P extends Params.GetCardChecklists>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardChecklists<P>> => cards.getCardChecklists(client, parameters, options),
      createCardChecklist: (parameters: CreateCardChecklist, options?: RequestOptions): Promise<Checklist> =>
        cards.createCardChecklist(client, parameters, options),
      getCardCheckItem: <const P extends Params.GetCardCheckItem>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardCheckItem<P>> => cards.getCardCheckItem(client, parameters, options),
      updateCardCheckItem: (parameters: UpdateCardCheckItem, options?: RequestOptions): Promise<CheckItem> =>
        cards.updateCardCheckItem(client, parameters, options),
      deleteCardCheckItem: (parameters: DeleteCardCheckItem, options?: RequestOptions): Promise<void> =>
        cards.deleteCardCheckItem(client, parameters, options),
      getCardList: <const P extends Params.GetCardList>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardList<P>> => cards.getCardList(client, parameters, options),
      getCardMembers: <const P extends Params.GetCardMembers>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardMembers<P>> => cards.getCardMembers(client, parameters, options),
      getCardMembersVoted: <const P extends Params.GetCardMembersVoted>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardMembersVoted<P>> => cards.getCardMembersVoted(client, parameters, options),
      voteOnCard: (parameters: VoteOnCard, options?: RequestOptions): Promise<void> =>
        cards.voteOnCard(client, parameters, options),
      getCardPluginData: (
        parameters: Params.GetCardPluginData,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardPluginData> => cards.getCardPluginData(client, parameters, options),
      getCardStickers: <const P extends Params.GetCardStickers>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardStickers<P>> => cards.getCardStickers(client, parameters, options),
      createCardSticker: (parameters: CreateCardSticker, options?: RequestOptions): Promise<CardSticker> =>
        cards.createCardSticker(client, parameters, options),
      getCardSticker: <const P extends Params.GetCardSticker>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardSticker<P>> => cards.getCardSticker(client, parameters, options),
      updateCardSticker: (parameters: UpdateCardSticker, options?: RequestOptions): Promise<CardSticker> =>
        cards.updateCardSticker(client, parameters, options),
      deleteCardSticker: (parameters: DeleteCardSticker, options?: RequestOptions): Promise<void> =>
        cards.deleteCardSticker(client, parameters, options),
      updateCardComment: (parameters: UpdateCardComment, options?: RequestOptions): Promise<Action> =>
        cards.updateCardComment(client, parameters, options),
      deleteCardComment: (parameters: DeleteCardComment, options?: RequestOptions): Promise<void> =>
        cards.deleteCardComment(client, parameters, options),
      updateCardCustomFieldItem: (parameters: UpdateCardCustomFieldItem, options?: RequestOptions): Promise<void> =>
        cards.updateCardCustomFieldItem(client, parameters, options),
      updateCardCustomFields: (parameters: UpdateCardCustomFields, options?: RequestOptions): Promise<void> =>
        cards.updateCardCustomFields(client, parameters, options),
      getCardCustomFieldItems: (
        parameters: Params.GetCardCustomFieldItems,
        options?: RequestOptions,
      ): ReturnType<typeof cards.getCardCustomFieldItems> => cards.getCardCustomFieldItems(client, parameters, options),
      createCardComment: (parameters: CreateCardComment, options?: RequestOptions): Promise<Action> =>
        cards.createCardComment(client, parameters, options),
      addCardLabel: (parameters: AddCardLabel, options?: RequestOptions): Promise<void> =>
        cards.addCardLabel(client, parameters, options),
      addCardMember: (parameters: AddCardMember, options?: RequestOptions): Promise<Member[]> =>
        cards.addCardMember(client, parameters, options),
      createCardLabel: (parameters: CreateCardLabel, options?: RequestOptions): Promise<Label> =>
        cards.createCardLabel(client, parameters, options),
      markCardNotificationsRead: (parameters: MarkCardNotificationsRead, options?: RequestOptions): Promise<void> =>
        cards.markCardNotificationsRead(client, parameters, options),
      removeCardLabel: (parameters: RemoveCardLabel, options?: RequestOptions): Promise<void> =>
        cards.removeCardLabel(client, parameters, options),
      removeCardMember: (parameters: RemoveCardMember, options?: RequestOptions): Promise<void> =>
        cards.removeCardMember(client, parameters, options),
      removeCardMemberVote: (parameters: RemoveCardMemberVote, options?: RequestOptions): Promise<void> =>
        cards.removeCardMemberVote(client, parameters, options),
      updateCardChecklistItem: (parameters: UpdateCardChecklistItem, options?: RequestOptions): Promise<CheckItem> =>
        cards.updateCardChecklistItem(client, parameters, options),
      removeCardChecklist: (parameters: RemoveCardChecklist, options?: RequestOptions): Promise<void> =>
        cards.removeCardChecklist(client, parameters, options),
    },
    checklists: {
      createChecklist: (parameters: CreateChecklist, options?: RequestOptions): Promise<Checklist> =>
        checklists.createChecklist(client, parameters, options),
      getChecklist: <const P extends Params.GetChecklist>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof checklists.getChecklist<P>> => checklists.getChecklist(client, parameters, options),
      updateChecklist: (parameters: UpdateChecklist, options?: RequestOptions): Promise<Checklist> =>
        checklists.updateChecklist(client, parameters, options),
      deleteChecklist: (parameters: DeleteChecklist, options?: RequestOptions): Promise<void> =>
        checklists.deleteChecklist(client, parameters, options),
      getChecklistField: <T = unknown>(
        parameters: GetChecklistField,
        options?: RequestOptions,
      ): Promise<FieldValue<T>> => checklists.getChecklistField<T>(client, parameters, options),
      updateChecklistField: (parameters: UpdateChecklistField, options?: RequestOptions): Promise<Checklist> =>
        checklists.updateChecklistField(client, parameters, options),
      getChecklistBoard: <const P extends Params.GetChecklistBoard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof checklists.getChecklistBoard<P>> =>
        checklists.getChecklistBoard(client, parameters, options),
      getChecklistCards: (
        parameters: Params.GetChecklistCards,
        options?: RequestOptions,
      ): ReturnType<typeof checklists.getChecklistCards> => checklists.getChecklistCards(client, parameters, options),
      getChecklistItems: <const P extends Params.GetChecklistItems>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof checklists.getChecklistItems<P>> =>
        checklists.getChecklistItems(client, parameters, options),
      createChecklistItem: (parameters: CreateChecklistItem, options?: RequestOptions): Promise<CheckItem> =>
        checklists.createChecklistItem(client, parameters, options),
      getChecklistItem: <const P extends Params.GetChecklistItem>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof checklists.getChecklistItem<P>> => checklists.getChecklistItem(client, parameters, options),
      deleteChecklistItem: (parameters: DeleteChecklistItem, options?: RequestOptions): Promise<void> =>
        checklists.deleteChecklistItem(client, parameters, options),
    },
    customFields: {
      createCustomField: (parameters: CreateCustomField, options?: RequestOptions): Promise<CustomField> =>
        customFields.createCustomField(client, parameters, options),
      getCustomField: (parameters: GetCustomField, options?: RequestOptions): Promise<CustomField> =>
        customFields.getCustomField(client, parameters, options),
      updateCustomField: (parameters: UpdateCustomField, options?: RequestOptions): Promise<CustomField> =>
        customFields.updateCustomField(client, parameters, options),
      deleteCustomField: (parameters: DeleteCustomField, options?: RequestOptions): Promise<void> =>
        customFields.deleteCustomField(client, parameters, options),
      getCustomFieldOptions: (
        parameters: Params.GetCustomFieldOptions,
        options?: RequestOptions,
      ): ReturnType<typeof customFields.getCustomFieldOptions> =>
        customFields.getCustomFieldOptions(client, parameters, options),
      createCustomFieldOption: (
        parameters: CreateCustomFieldOption,
        options?: RequestOptions,
      ): Promise<CustomFieldOption> => customFields.createCustomFieldOption(client, parameters, options),
      getCustomFieldOption: (parameters: GetCustomFieldOption, options?: RequestOptions): Promise<CustomFieldOption> =>
        customFields.getCustomFieldOption(client, parameters, options),
      deleteCustomFieldOption: (parameters: DeleteCustomFieldOption, options?: RequestOptions): Promise<void> =>
        customFields.deleteCustomFieldOption(client, parameters, options),
    },
    emoji: {
      getEmoji: (parameters?: GetEmoji, options?: RequestOptions): Promise<Emoji> =>
        emoji.getEmoji(client, parameters, options),
    },
    enterprises: {
      activateEnterpriseMember: (
        parameters: { id: string; idMember: string },
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.activateEnterpriseMember> =>
        enterprises.activateEnterpriseMember(client, parameters, options),

      licenseEnterpriseMember: (
        parameters: { id: string; idMember: string },
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.licenseEnterpriseMember> =>
        enterprises.licenseEnterpriseMember(client, parameters, options),

      unlicenseEnterpriseMember: (
        parameters: { id: string; idMember: string },
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.unlicenseEnterpriseMember> =>
        enterprises.unlicenseEnterpriseMember(client, parameters, options),

      getEnterprise: <const P extends Params.GetEnterprise>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterprise<P>> => enterprises.getEnterprise(client, parameters, options),
      getEnterpriseAuditLog: (
        parameters: Params.GetEnterpriseAuditLog,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseAuditLog> =>
        enterprises.getEnterpriseAuditLog(client, parameters, options),
      getEnterpriseAdmins: <const P extends Params.GetEnterpriseAdmins>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseAdmins<P>> =>
        enterprises.getEnterpriseAdmins(client, parameters, options),
      getEnterpriseSignUpUrl: (
        parameters: GetEnterpriseSignUpUrl,
        options?: RequestOptions,
      ): Promise<GetEnterpriseSignUpUrlModel> => enterprises.getEnterpriseSignUpUrl(client, parameters, options),
      getUser: (parameters: Params.GetUser, options?: RequestOptions): ReturnType<typeof enterprises.getUser> =>
        enterprises.getUser(client, parameters, options),
      getEnterpriseMembers: <const P extends Params.GetEnterpriseMembers>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseMembers<P>> =>
        enterprises.getEnterpriseMembers(client, parameters, options),
      getEnterpriseMember: <const P extends Params.GetEnterpriseMember>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseMember<P>> =>
        enterprises.getEnterpriseMember(client, parameters, options),
      getEnterpriseTransferrableOrganization: (
        parameters: GetEnterpriseTransferrableOrganization,
        options?: RequestOptions,
      ): Promise<TransferrableOrganization> =>
        enterprises.getEnterpriseTransferrableOrganization(client, parameters, options),
      getEnterpriseBulkTransferrableOrganizations: (
        parameters: Params.GetEnterpriseBulkTransferrableOrganizations,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseBulkTransferrableOrganizations> =>
        enterprises.getEnterpriseBulkTransferrableOrganizations(client, parameters, options),
      updateEnterpriseJoinRequests: (
        parameters: UpdateEnterpriseJoinRequests,
        options?: RequestOptions,
      ): Promise<void> => enterprises.updateEnterpriseJoinRequests(client, parameters, options),
      getEnterpriseClaimableOrganizations: (
        parameters: Params.GetEnterpriseClaimableOrganizations,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseClaimableOrganizations> =>
        enterprises.getEnterpriseClaimableOrganizations(client, parameters, options),
      getEnterprisePendingOrganizations: (
        parameters: Params.GetEnterprisePendingOrganizations,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterprisePendingOrganizations> =>
        enterprises.getEnterprisePendingOrganizations(client, parameters, options),
      createEnterpriseToken: (parameters: CreateEnterpriseToken, options?: RequestOptions): Promise<APIToken> =>
        enterprises.createEnterpriseToken(client, parameters, options),
      getEnterpriseOrganizations: <const P extends Params.GetEnterpriseOrganizations>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseOrganizations<P>> =>
        enterprises.getEnterpriseOrganizations(client, parameters, options),
      addEnterpriseOrganization: (
        parameters: AddEnterpriseOrganization,
        options?: RequestOptions,
      ): Promise<Organization[]> => enterprises.addEnterpriseOrganization(client, parameters, options),
      updateEnterpriseMemberLicensed: (
        parameters: UpdateEnterpriseMemberLicensed,
        options?: RequestOptions,
      ): Promise<Member> => enterprises.updateEnterpriseMemberLicensed(client, parameters, options),
      deactivateEnterpriseMember: (parameters: DeactivateEnterpriseMember, options?: RequestOptions): Promise<Member> =>
        enterprises.deactivateEnterpriseMember(client, parameters, options),
      addEnterpriseAdmin: (parameters: AddEnterpriseAdmin, options?: RequestOptions): Promise<void> =>
        enterprises.addEnterpriseAdmin(client, parameters, options),
      removeEnterpriseAdmin: (parameters: RemoveEnterpriseAdmin, options?: RequestOptions): Promise<void> =>
        enterprises.removeEnterpriseAdmin(client, parameters, options),
      removeEnterpriseOrganization: (
        parameters: RemoveEnterpriseOrganization,
        options?: RequestOptions,
      ): Promise<void> => enterprises.removeEnterpriseOrganization(client, parameters, options),
      getEnterpriseBulkOrganizations: (
        parameters: Params.GetEnterpriseBulkOrganizations,
        options?: RequestOptions,
      ): ReturnType<typeof enterprises.getEnterpriseBulkOrganizations> =>
        enterprises.getEnterpriseBulkOrganizations(client, parameters, options),
    },
    labels: {
      getLabel: <const P extends Params.GetLabel>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof labels.getLabel<P>> => labels.getLabel(client, parameters, options),
      updateLabel: (parameters: UpdateLabel, options?: RequestOptions): Promise<Label> =>
        labels.updateLabel(client, parameters, options),
      deleteLabel: (parameters: DeleteLabel, options?: RequestOptions): Promise<void> =>
        labels.deleteLabel(client, parameters, options),
      updateLabelField: (parameters: UpdateLabelField, options?: RequestOptions): Promise<Label> =>
        labels.updateLabelField(client, parameters, options),
      createLabel: (parameters: CreateLabel, options?: RequestOptions): Promise<Label> =>
        labels.createLabel(client, parameters, options),
    },
    lists: {
      restoreList: (parameters: { id: string }, options?: RequestOptions): ReturnType<typeof lists.restoreList> =>
        lists.restoreList(client, parameters, options),

      subscribeToList: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof lists.subscribeToList> => lists.subscribeToList(client, parameters, options),

      unsubscribeFromList: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof lists.unsubscribeFromList> => lists.unsubscribeFromList(client, parameters, options),

      getList: <const P extends Params.GetList>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof lists.getList<P>> => lists.getList(client, parameters, options),
      updateList: (parameters: UpdateList, options?: RequestOptions): Promise<TrelloList> =>
        lists.updateList(client, parameters, options),
      createList: (parameters: CreateList, options?: RequestOptions): Promise<TrelloList> =>
        lists.createList(client, parameters, options),
      archiveAllListCards: (parameters: ArchiveAllListCards, options?: RequestOptions): Promise<void> =>
        lists.archiveAllListCards(client, parameters, options),
      moveAllListCards: (parameters: MoveAllListCards, options?: RequestOptions): Promise<void> =>
        lists.moveAllListCards(client, parameters, options),
      archiveList: (parameters: ArchiveList, options?: RequestOptions): Promise<TrelloList> =>
        lists.archiveList(client, parameters, options),
      moveListToBoard: (parameters: MoveListToBoard, options?: RequestOptions): Promise<TrelloList> =>
        lists.moveListToBoard(client, parameters, options),
      updateListField: (parameters: UpdateListField, options?: RequestOptions): Promise<TrelloList> =>
        lists.updateListField(client, parameters, options),
      getListActions: <const P extends Params.GetListActions>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof lists.getListActions<P>> => lists.getListActions(client, parameters, options),
      getListBoard: <const P extends Params.GetListBoard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof lists.getListBoard<P>> => lists.getListBoard(client, parameters, options),
      getListCards: <const P extends Params.GetListCards>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof lists.getListCards<P>> => lists.getListCards(client, parameters, options),
    },
    members: {
      /** @experimental */
      getMemberPluginData: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberPluginData> => members.getMemberPluginData(client, parameters, options),

      getMember: <const P extends Params.GetMember>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMember<P>> => members.getMember(client, parameters, options),
      updateMember: (parameters: UpdateMember, options?: RequestOptions): Promise<Member> =>
        members.updateMember(client, parameters, options),
      getMemberField: <T = unknown>(parameters: GetMemberField, options?: RequestOptions): Promise<FieldValue<T>> =>
        members.getMemberField<T>(client, parameters, options),
      getMemberActions: <const P extends Params.GetMemberActions>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberActions<P>> => members.getMemberActions(client, parameters, options),
      getMemberBoardBackgrounds: (
        parameters: Params.GetMemberBoardBackgrounds,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberBoardBackgrounds> =>
        members.getMemberBoardBackgrounds(client, parameters, options),
      createMemberBoardBackground: (
        parameters: CreateMemberBoardBackground,
        options?: RequestOptions,
      ): Promise<BoardBackground[]> => members.createMemberBoardBackground(client, parameters, options),
      getMemberBoardBackground: <const P extends Params.GetMemberBoardBackground>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberBoardBackground<P>> =>
        members.getMemberBoardBackground(client, parameters, options),
      updateMemberBoardBackground: (
        parameters: UpdateMemberBoardBackground,
        options?: RequestOptions,
      ): Promise<BoardBackground> => members.updateMemberBoardBackground(client, parameters, options),
      deleteMemberBoardBackground: (parameters: DeleteMemberBoardBackground, options?: RequestOptions): Promise<void> =>
        members.deleteMemberBoardBackground(client, parameters, options),
      getMemberBoardStars: (
        parameters: Params.GetMemberBoardStars,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberBoardStars> => members.getMemberBoardStars(client, parameters, options),
      starBoard: (parameters: StarBoard, options?: RequestOptions): Promise<BoardStars> =>
        members.starBoard(client, parameters, options),
      getMemberBoardStar: (parameters: GetMemberBoardStar, options?: RequestOptions): Promise<BoardStars> =>
        members.getMemberBoardStar(client, parameters, options),
      updateMemberBoardStar: (parameters: UpdateMemberBoardStar, options?: RequestOptions): Promise<BoardStars> =>
        members.updateMemberBoardStar(client, parameters, options),
      unstarBoard: (parameters: UnstarBoard, options?: RequestOptions): Promise<void> =>
        members.unstarBoard(client, parameters, options),
      getMemberBoards: <const P extends Params.GetMemberBoards>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberBoards<P>> => members.getMemberBoards(client, parameters, options),
      getMemberInvitedBoards: <const P extends Params.GetMemberInvitedBoards>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberInvitedBoards<P>> =>
        members.getMemberInvitedBoards(client, parameters, options),
      getMemberCards: <const P extends Params.GetMemberCards>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberCards<P>> => members.getMemberCards(client, parameters, options),
      getMemberCustomBoardBackgrounds: (
        parameters: Params.GetMemberCustomBoardBackgrounds,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberCustomBoardBackgrounds> =>
        members.getMemberCustomBoardBackgrounds(client, parameters, options),
      createMemberCustomBoardBackground: (
        parameters: CreateMemberCustomBoardBackground,
        options?: RequestOptions,
      ): Promise<BoardBackground> => members.createMemberCustomBoardBackground(client, parameters, options),
      getMemberCustomBoardBackground: (
        parameters: GetMemberCustomBoardBackground,
        options?: RequestOptions,
      ): Promise<BoardBackground> => members.getMemberCustomBoardBackground(client, parameters, options),
      updateMemberCustomBoardBackground: (
        parameters: UpdateMemberCustomBoardBackground,
        options?: RequestOptions,
      ): Promise<BoardBackground> => members.updateMemberCustomBoardBackground(client, parameters, options),
      deleteMemberCustomBoardBackground: (
        parameters: DeleteMemberCustomBoardBackground,
        options?: RequestOptions,
      ): Promise<void> => members.deleteMemberCustomBoardBackground(client, parameters, options),
      getMemberCustomEmojis: (
        parameters: Params.GetMemberCustomEmojis,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberCustomEmojis> => members.getMemberCustomEmojis(client, parameters, options),
      uploadMemberCustomEmoji: (parameters: UploadMemberCustomEmoji, options?: RequestOptions): Promise<CustomEmoji> =>
        members.uploadMemberCustomEmoji(client, parameters, options),
      getMemberCustomEmoji: <const P extends Params.GetMemberCustomEmoji>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberCustomEmoji<P>> =>
        members.getMemberCustomEmoji(client, parameters, options),
      getMemberCustomStickers: (
        parameters: Params.GetMemberCustomStickers,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberCustomStickers> =>
        members.getMemberCustomStickers(client, parameters, options),
      uploadMemberCustomSticker: (
        parameters: UploadMemberCustomSticker,
        options?: RequestOptions,
      ): Promise<CustomSticker> => members.uploadMemberCustomSticker(client, parameters, options),
      getMemberCustomSticker: <const P extends Params.GetMemberCustomSticker>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberCustomSticker<P>> =>
        members.getMemberCustomSticker(client, parameters, options),
      deleteMemberCustomSticker: (parameters: DeleteMemberCustomSticker, options?: RequestOptions): Promise<void> =>
        members.deleteMemberCustomSticker(client, parameters, options),
      getMemberNotifications: <const P extends Params.GetMemberNotifications>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberNotifications<P>> =>
        members.getMemberNotifications(client, parameters, options),
      getMemberOrganizations: <const P extends Params.GetMemberOrganizations>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberOrganizations<P>> =>
        members.getMemberOrganizations(client, parameters, options),
      getMemberInvitedOrganizations: <const P extends Params.GetMemberInvitedOrganizations>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberInvitedOrganizations<P>> =>
        members.getMemberInvitedOrganizations(client, parameters, options),
      getMemberSavedSearches: (
        parameters: Params.GetMemberSavedSearches,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberSavedSearches> =>
        members.getMemberSavedSearches(client, parameters, options),
      createMemberSavedSearch: (parameters: CreateMemberSavedSearch, options?: RequestOptions): Promise<SavedSearch> =>
        members.createMemberSavedSearch(client, parameters, options),
      getMemberSavedSearch: (parameters: GetMemberSavedSearch, options?: RequestOptions): Promise<SavedSearch> =>
        members.getMemberSavedSearch(client, parameters, options),
      updateMemberSavedSearch: (parameters: UpdateMemberSavedSearch, options?: RequestOptions): Promise<SavedSearch> =>
        members.updateMemberSavedSearch(client, parameters, options),
      deleteMemberSavedSearch: (parameters: DeleteMemberSavedSearch, options?: RequestOptions): Promise<void> =>
        members.deleteMemberSavedSearch(client, parameters, options),
      getMemberTokens: (
        parameters: Params.GetMemberTokens,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberTokens> => members.getMemberTokens(client, parameters, options),
      uploadMemberAvatar: (parameters: UploadMemberAvatar, options?: RequestOptions): Promise<void> =>
        members.uploadMemberAvatar(client, parameters, options),
      dismissMemberOneTimeMessage: (parameters: DismissMemberOneTimeMessage, options?: RequestOptions): Promise<void> =>
        members.dismissMemberOneTimeMessage(client, parameters, options),
      getMemberNotificationChannelSettings: (
        parameters: Params.GetMemberNotificationChannelSettings,
        options?: RequestOptions,
      ): ReturnType<typeof members.getMemberNotificationChannelSettings> =>
        members.getMemberNotificationChannelSettings(client, parameters, options),
      updateMemberNotificationChannelSettings: (
        parameters: UpdateMemberNotificationChannelSettings,
        options?: RequestOptions,
      ): Promise<NotificationChannelSettings> =>
        members.updateMemberNotificationChannelSettings(client, parameters, options),
      getMemberNotificationChannelSetting: (
        parameters: GetMemberNotificationChannelSetting,
        options?: RequestOptions,
      ): Promise<NotificationChannelSettings> =>
        members.getMemberNotificationChannelSetting(client, parameters, options),
      updateMemberNotificationChannelSetting: (
        parameters: UpdateMemberNotificationChannelSetting,
        options?: RequestOptions,
      ): Promise<NotificationChannelSettings> =>
        members.updateMemberNotificationChannelSetting(client, parameters, options),
      updateMemberNotificationChannelBlockedKey: (
        parameters: UpdateMemberNotificationChannelBlockedKey,
        options?: RequestOptions,
      ): Promise<NotificationChannelSettings> =>
        members.updateMemberNotificationChannelBlockedKey(client, parameters, options),
    },
    notifications: {
      markNotificationRead: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof notifications.markNotificationRead> =>
        notifications.markNotificationRead(client, parameters, options),

      markNotificationUnread: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof notifications.markNotificationUnread> =>
        notifications.markNotificationUnread(client, parameters, options),

      getNotification: <const P extends Params.GetNotification>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof notifications.getNotification<P>> =>
        notifications.getNotification(client, parameters, options),
      updateNotification: (parameters: UpdateNotification, options?: RequestOptions): Promise<Notification> =>
        notifications.updateNotification(client, parameters, options),
      getNotificationField: <T = unknown>(
        parameters: GetNotificationField,
        options?: RequestOptions,
      ): Promise<FieldValue<T>> => notifications.getNotificationField<T>(client, parameters, options),
      markAllNotificationsRead: (parameters: MarkAllNotificationsRead, options?: RequestOptions): Promise<void> =>
        notifications.markAllNotificationsRead(client, parameters, options),
      updateNotificationUnreadStatus: (
        parameters: UpdateNotificationUnreadStatus,
        options?: RequestOptions,
      ): Promise<Notification> => notifications.updateNotificationUnreadStatus(client, parameters, options),
      getNotificationBoard: <const P extends Params.GetNotificationBoard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof notifications.getNotificationBoard<P>> =>
        notifications.getNotificationBoard(client, parameters, options),
      getNotificationCard: <const P extends Params.GetNotificationCard>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof notifications.getNotificationCard<P>> =>
        notifications.getNotificationCard(client, parameters, options),
      getNotificationList: <const P extends Params.GetNotificationList>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof notifications.getNotificationList<P>> =>
        notifications.getNotificationList(client, parameters, options),
      getNotificationMember: <const P extends Params.GetNotificationMember>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof notifications.getNotificationMember<P>> =>
        notifications.getNotificationMember(client, parameters, options),
      getNotificationCreator: <const P extends Params.GetNotificationCreator>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof notifications.getNotificationCreator<P>> =>
        notifications.getNotificationCreator(client, parameters, options),
      getNotificationOrganization: <const P extends Params.GetNotificationOrganization>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof notifications.getNotificationOrganization<P>> =>
        notifications.getNotificationOrganization(client, parameters, options),
    },
    organizations: {
      activateOrganizationMember: (
        parameters: { id: string; idMember: string },
        options?: RequestOptions,
      ): ReturnType<typeof organizations.activateOrganizationMember> =>
        organizations.activateOrganizationMember(client, parameters, options),

      createOrganization: (parameters: CreateOrganization, options?: RequestOptions): Promise<Organization> =>
        organizations.createOrganization(client, parameters, options),
      getOrganization: (parameters: GetOrganization, options?: RequestOptions): Promise<Organization> =>
        organizations.getOrganization(client, parameters, options),
      updateOrganization: (parameters: UpdateOrganization, options?: RequestOptions): Promise<Organization> =>
        organizations.updateOrganization(client, parameters, options),
      deleteOrganization: (parameters: DeleteOrganization, options?: RequestOptions): Promise<void> =>
        organizations.deleteOrganization(client, parameters, options),
      getOrganizationField: <T = unknown>(
        parameters: GetOrganizationField,
        options?: RequestOptions,
      ): Promise<FieldValue<T>> => organizations.getOrganizationField<T>(client, parameters, options),
      getOrganizationActions: <const P extends Params.GetOrganizationActions>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof organizations.getOrganizationActions<P>> =>
        organizations.getOrganizationActions(client, parameters, options),
      getOrganizationBoards: <const P extends Params.GetOrganizationBoards>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof organizations.getOrganizationBoards<P>> =>
        organizations.getOrganizationBoards(client, parameters, options),
      getOrganizationExports: (
        parameters: Params.GetOrganizationExports,
        options?: RequestOptions,
      ): ReturnType<typeof organizations.getOrganizationExports> =>
        organizations.getOrganizationExports(client, parameters, options),
      createOrganizationExport: (parameters: CreateOrganizationExport, options?: RequestOptions): Promise<Export> =>
        organizations.createOrganizationExport(client, parameters, options),
      getOrganizationMembers: (
        parameters: Params.GetOrganizationMembers,
        options?: RequestOptions,
      ): ReturnType<typeof organizations.getOrganizationMembers> =>
        organizations.getOrganizationMembers(client, parameters, options),
      updateOrganizationMembers: (parameters: UpdateOrganizationMembers, options?: RequestOptions): Promise<void> =>
        organizations.updateOrganizationMembers(client, parameters, options),
      getOrganizationMemberships: (
        parameters: Params.GetOrganizationMemberships,
        options?: RequestOptions,
      ): ReturnType<typeof organizations.getOrganizationMemberships> =>
        organizations.getOrganizationMemberships(client, parameters, options),
      getOrganizationMembership: (
        parameters: GetOrganizationMembership,
        options?: RequestOptions,
      ): Promise<Memberships> => organizations.getOrganizationMembership(client, parameters, options),
      getOrganizationPluginData: (
        parameters: Params.GetOrganizationPluginData,
        options?: RequestOptions,
      ): ReturnType<typeof organizations.getOrganizationPluginData> =>
        organizations.getOrganizationPluginData(client, parameters, options),
      getOrganizationTags: (
        parameters: Params.GetOrganizationTags,
        options?: RequestOptions,
      ): ReturnType<typeof organizations.getOrganizationTags> =>
        organizations.getOrganizationTags(client, parameters, options),
      createOrganizationTag: (parameters: CreateOrganizationTag, options?: RequestOptions): Promise<Tag> =>
        organizations.createOrganizationTag(client, parameters, options),
      updateOrganizationMember: (parameters: UpdateOrganizationMember, options?: RequestOptions): Promise<Member> =>
        organizations.updateOrganizationMember(client, parameters, options),
      removeOrganizationMember: (parameters: RemoveOrganizationMember, options?: RequestOptions): Promise<void> =>
        organizations.removeOrganizationMember(client, parameters, options),
      deactivateOrganizationMember: (
        parameters: DeactivateOrganizationMember,
        options?: RequestOptions,
      ): Promise<void> => organizations.deactivateOrganizationMember(client, parameters, options),
      uploadOrganizationLogo: (parameters: UploadOrganizationLogo, options?: RequestOptions): Promise<Organization> =>
        organizations.uploadOrganizationLogo(client, parameters, options),
      deleteOrganizationLogo: (parameters: DeleteOrganizationLogo, options?: RequestOptions): Promise<void> =>
        organizations.deleteOrganizationLogo(client, parameters, options),
      removeOrganizationMemberFromAllBoards: (
        parameters: RemoveOrganizationMemberFromAllBoards,
        options?: RequestOptions,
      ): Promise<void> => organizations.removeOrganizationMemberFromAllBoards(client, parameters, options),
      deleteOrganizationAssociatedDomain: (
        parameters: DeleteOrganizationAssociatedDomain,
        options?: RequestOptions,
      ): Promise<void> => organizations.deleteOrganizationAssociatedDomain(client, parameters, options),
      deleteOrganizationInviteRestriction: (
        parameters: DeleteOrganizationInviteRestriction,
        options?: RequestOptions,
      ): Promise<void> => organizations.deleteOrganizationInviteRestriction(client, parameters, options),
      deleteOrganizationTag: (parameters: DeleteOrganizationTag, options?: RequestOptions): Promise<void> =>
        organizations.deleteOrganizationTag(client, parameters, options),
      getOrganizationNewBillableGuests: (
        parameters: GetOrganizationNewBillableGuests,
        options?: RequestOptions,
      ): Promise<unknown> => organizations.getOrganizationNewBillableGuests(client, parameters, options),
    },
    plugins: {
      getPlugin: (parameters: GetPlugin, options?: RequestOptions): Promise<Plugin> =>
        plugins.getPlugin(client, parameters, options),
      updatePlugin: (parameters: UpdatePlugin, options?: RequestOptions): Promise<Plugin> =>
        plugins.updatePlugin(client, parameters, options),
      createPluginListing: (parameters: CreatePluginListing, options?: RequestOptions): Promise<PluginListing> =>
        plugins.createPluginListing(client, parameters, options),
      getPluginMemberPrivacyCompliance: (
        parameters: GetPluginMemberPrivacyCompliance,
        options?: RequestOptions,
      ): Promise<void> => plugins.getPluginMemberPrivacyCompliance(client, parameters, options),
      updatePluginListing: (parameters: UpdatePluginListing, options?: RequestOptions): Promise<PluginListing> =>
        plugins.updatePluginListing(client, parameters, options),
    },
    search: {
      searchCards: <const P extends Omit<Params.Search, 'modelTypes'>>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof search.searchCards<P>> => search.searchCards(client, parameters, options),

      searchBoards: <const P extends Omit<Params.Search, 'modelTypes'>>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof search.searchBoards<P>> => search.searchBoards(client, parameters, options),

      searchOrganizations: <const P extends Omit<Params.Search, 'modelTypes'>>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof search.searchOrganizations<P>> => search.searchOrganizations(client, parameters, options),

      search: <const P extends Params.Search>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof search.search<P>> => search.search(client, parameters, options),
      searchMembers: (
        parameters: Params.SearchMembers,
        options?: RequestOptions,
      ): ReturnType<typeof search.searchMembers> => search.searchMembers(client, parameters, options),
    },
    tokens: {
      getToken: <const P extends Params.GetToken>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof tokens.getToken<P>> => tokens.getToken(client, parameters, options),
      getTokenMember: <const P extends Params.GetTokenMember>(
        parameters: P,
        options?: RequestOptions,
      ): ReturnType<typeof tokens.getTokenMember<P>> => tokens.getTokenMember(client, parameters, options),
      getTokenWebhooks: (
        parameters: Params.GetTokenWebhooks,
        options?: RequestOptions,
      ): ReturnType<typeof tokens.getTokenWebhooks> => tokens.getTokenWebhooks(client, parameters, options),
      createTokenWebhook: (parameters: CreateTokenWebhook, options?: RequestOptions): Promise<Webhook> =>
        tokens.createTokenWebhook(client, parameters, options),
      getTokenWebhook: (parameters: GetTokenWebhook, options?: RequestOptions): Promise<Webhook> =>
        tokens.getTokenWebhook(client, parameters, options),
      updateTokenWebhook: (parameters: UpdateTokenWebhook, options?: RequestOptions): Promise<void> =>
        tokens.updateTokenWebhook(client, parameters, options),
      deleteTokenWebhook: (parameters: DeleteTokenWebhook, options?: RequestOptions): Promise<void> =>
        tokens.deleteTokenWebhook(client, parameters, options),
      deleteToken: (parameters: DeleteToken, options?: RequestOptions): Promise<void> =>
        tokens.deleteToken(client, parameters, options),
    },
    webhooks: {
      enableWebhook: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof webhooks.enableWebhook> => webhooks.enableWebhook(client, parameters, options),

      disableWebhook: (
        parameters: { id: string },
        options?: RequestOptions,
      ): ReturnType<typeof webhooks.disableWebhook> => webhooks.disableWebhook(client, parameters, options),

      createWebhook: (parameters: CreateWebhook, options?: RequestOptions): Promise<Webhook> =>
        webhooks.createWebhook(client, parameters, options),
      getWebhook: (parameters: GetWebhook, options?: RequestOptions): Promise<Webhook> =>
        webhooks.getWebhook(client, parameters, options),
      updateWebhook: (parameters: UpdateWebhook, options?: RequestOptions): Promise<Webhook> =>
        webhooks.updateWebhook(client, parameters, options),
      deleteWebhook: (parameters: DeleteWebhook, options?: RequestOptions): Promise<void> =>
        webhooks.deleteWebhook(client, parameters, options),
      getWebhookField: <T = unknown>(parameters: GetWebhookField, options?: RequestOptions): Promise<FieldValue<T>> =>
        webhooks.getWebhookField<T>(client, parameters, options),
    },
  };
}

export type TrelloClient = ReturnType<typeof createTrelloClient>;

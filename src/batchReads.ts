import type * as Params from '#/parameters';
import type { Client } from './core';
import * as actions from './api/actions';
import * as boards from './api/boards';
import * as cards from './api/cards';
import * as checklists from './api/checklists';
import * as customFields from './api/customFields';
import * as emoji from './api/emoji';
import * as enterprises from './api/enterprises';
import * as labels from './api/labels';
import * as lists from './api/lists';
import * as members from './api/members';
import * as notifications from './api/notifications';
import * as organizations from './api/organizations';
import * as plugins from './api/plugins';
import * as search from './api/search';
import * as tokens from './api/tokens';
import * as webhooks from './api/webhooks';

export function bindReads(client: Client) {
  return {
    actions: {
      getAction: <const P extends Params.GetAction>(parameters: P): ReturnType<typeof actions.getAction<P>> =>
        actions.getAction(client, parameters),
      getActionField: <T = unknown>(parameters: Params.GetActionField): ReturnType<typeof actions.getActionField<T>> =>
        actions.getActionField<T>(client, parameters),
      getActionBoard: <const P extends Params.GetActionBoard>(
        parameters: P,
      ): ReturnType<typeof actions.getActionBoard<P>> => actions.getActionBoard(client, parameters),
      getActionCard: <const P extends Params.GetActionCard>(
        parameters: P,
      ): ReturnType<typeof actions.getActionCard<P>> => actions.getActionCard(client, parameters),
      getActionList: <const P extends Params.GetActionList>(
        parameters: P,
      ): ReturnType<typeof actions.getActionList<P>> => actions.getActionList(client, parameters),
      getActionMember: <const P extends Params.GetActionMember>(
        parameters: P,
      ): ReturnType<typeof actions.getActionMember<P>> => actions.getActionMember(client, parameters),
      getActionCreator: <const P extends Params.GetActionCreator>(
        parameters: P,
      ): ReturnType<typeof actions.getActionCreator<P>> => actions.getActionCreator(client, parameters),
      getActionOrganization: <const P extends Params.GetActionOrganization>(
        parameters: P,
      ): ReturnType<typeof actions.getActionOrganization<P>> => actions.getActionOrganization(client, parameters),
      getActionReactions: (
        parameters: Params.GetActionReactions,
      ): Promise<Awaited<ReturnType<typeof actions.getActionReactions>>> =>
        actions.getActionReactions(client, parameters),
      getActionReaction: (parameters: Params.GetActionReaction): ReturnType<typeof actions.getActionReaction> =>
        actions.getActionReaction(client, parameters),
      getActionReactionSummary: (
        parameters: Params.GetActionReactionSummary,
      ): Promise<Awaited<ReturnType<typeof actions.getActionReactionSummary>>> =>
        actions.getActionReactionSummary(client, parameters),
    },
    boards: {
      getBoardMemberships: <const P extends Params.GetBoardMemberships>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardMemberships<P>>>> =>
        boards.getBoardMemberships(client, parameters),
      getBoard: <const P extends Params.GetBoard>(parameters: P): ReturnType<typeof boards.getBoard<P>> =>
        boards.getBoard(client, parameters),
      getBoardField: <T = unknown>(parameters: Params.GetBoardField): ReturnType<typeof boards.getBoardField<T>> =>
        boards.getBoardField<T>(client, parameters),
      getBoardActions: <const P extends Params.GetBoardActions>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardActions<P>>>> => boards.getBoardActions(client, parameters),
      getBoardStars: (parameters: Params.GetBoardStars): Promise<Awaited<ReturnType<typeof boards.getBoardStars>>> =>
        boards.getBoardStars(client, parameters),
      getBoardChecklists: (
        parameters: Params.GetBoardChecklists,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardChecklists>>> =>
        boards.getBoardChecklists(client, parameters),
      getBoardCards: <const P extends Params.GetBoardCards>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardCards<P>>>> => boards.getBoardCards(client, parameters),
      getBoardCardsByFilter: <const P extends Params.GetBoardCardsByFilter>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardCardsByFilter<P>>>> =>
        boards.getBoardCardsByFilter(client, parameters),
      getBoardCustomFields: (
        parameters: Params.GetBoardCustomFields,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardCustomFields>>> =>
        boards.getBoardCustomFields(client, parameters),
      getBoardLabels: <const P extends Params.GetBoardLabels>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardLabels<P>>>> => boards.getBoardLabels(client, parameters),
      getBoardLists: <const P extends Params.GetBoardLists>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardLists<P>>>> => boards.getBoardLists(client, parameters),
      getBoardListsByFilter: (
        parameters: Params.GetBoardListsByFilter,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardListsByFilter>>> =>
        boards.getBoardListsByFilter(client, parameters),
      getBoardMembers: (
        parameters: Params.GetBoardMembers,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardMembers>>> => boards.getBoardMembers(client, parameters),
      getBoardPlugins: (
        parameters: Params.GetBoardPlugins,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardPlugins>>> => boards.getBoardPlugins(client, parameters),
      getBoardPowerUps: (
        parameters: Params.GetBoardPowerUps,
      ): Promise<Awaited<ReturnType<typeof boards.getBoardPowerUps>>> => boards.getBoardPowerUps(client, parameters),
      getBoardExport: (parameters: Params.GetBoardExport): ReturnType<typeof boards.getBoardExport> =>
        boards.getBoardExport(client, parameters),
      downloadBoardExport: (parameters: Params.DownloadBoardExport): ReturnType<typeof boards.downloadBoardExport> =>
        boards.downloadBoardExport(client, parameters),
      getBoardMostRecentExport: (
        parameters: Params.GetBoardMostRecentExport,
      ): ReturnType<typeof boards.getBoardMostRecentExport> => boards.getBoardMostRecentExport(client, parameters),
      /** @experimental */
      getBoardPluginData: (parameters: {
        id: string;
      }): Promise<Awaited<ReturnType<typeof boards.getBoardPluginData>>> =>
        boards.getBoardPluginData(client, parameters),
    },
    cards: {
      getCard: <const P extends Params.GetCard>(parameters: P): ReturnType<typeof cards.getCard<P>> =>
        cards.getCard(client, parameters),
      getCardField: <T = unknown>(parameters: Params.GetCardField): ReturnType<typeof cards.getCardField<T>> =>
        cards.getCardField<T>(client, parameters),
      getCardActions: <const P extends Params.GetCardActions>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof cards.getCardActions<P>>>> => cards.getCardActions(client, parameters),
      getCardAttachments: <const P extends Params.GetCardAttachments>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof cards.getCardAttachments<P>>>> =>
        cards.getCardAttachments(client, parameters),
      getCardAttachment: <const P extends Params.GetCardAttachment>(
        parameters: P,
      ): ReturnType<typeof cards.getCardAttachment<P>> => cards.getCardAttachment(client, parameters),
      getCardBoard: <const P extends Params.GetCardBoard>(parameters: P): ReturnType<typeof cards.getCardBoard<P>> =>
        cards.getCardBoard(client, parameters),
      getCardCheckItemStates: <const P extends Params.GetCardCheckItemStates>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof cards.getCardCheckItemStates<P>>>> =>
        cards.getCardCheckItemStates(client, parameters),
      getCardChecklists: <const P extends Params.GetCardChecklists>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof cards.getCardChecklists<P>>>> => cards.getCardChecklists(client, parameters),
      getCardCheckItem: <const P extends Params.GetCardCheckItem>(
        parameters: P,
      ): ReturnType<typeof cards.getCardCheckItem<P>> => cards.getCardCheckItem(client, parameters),
      getCardList: <const P extends Params.GetCardList>(parameters: P): ReturnType<typeof cards.getCardList<P>> =>
        cards.getCardList(client, parameters),
      getCardMembers: <const P extends Params.GetCardMembers>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof cards.getCardMembers<P>>>> => cards.getCardMembers(client, parameters),
      getCardMembersVoted: <const P extends Params.GetCardMembersVoted>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof cards.getCardMembersVoted<P>>>> =>
        cards.getCardMembersVoted(client, parameters),
      getCardPluginData: (
        parameters: Params.GetCardPluginData,
      ): Promise<Awaited<ReturnType<typeof cards.getCardPluginData>>> => cards.getCardPluginData(client, parameters),
      getCardStickers: <const P extends Params.GetCardStickers>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof cards.getCardStickers<P>>>> => cards.getCardStickers(client, parameters),
      getCardSticker: <const P extends Params.GetCardSticker>(
        parameters: P,
      ): ReturnType<typeof cards.getCardSticker<P>> => cards.getCardSticker(client, parameters),
      getCardCustomFieldItems: (
        parameters: Params.GetCardCustomFieldItems,
      ): Promise<Awaited<ReturnType<typeof cards.getCardCustomFieldItems>>> =>
        cards.getCardCustomFieldItems(client, parameters),
    },
    checklists: {
      getChecklist: <const P extends Params.GetChecklist>(
        parameters: P,
      ): ReturnType<typeof checklists.getChecklist<P>> => checklists.getChecklist(client, parameters),
      getChecklistField: <T = unknown>(
        parameters: Params.GetChecklistField,
      ): ReturnType<typeof checklists.getChecklistField<T>> => checklists.getChecklistField<T>(client, parameters),
      getChecklistBoard: <const P extends Params.GetChecklistBoard>(
        parameters: P,
      ): ReturnType<typeof checklists.getChecklistBoard<P>> => checklists.getChecklistBoard(client, parameters),
      getChecklistCards: (
        parameters: Params.GetChecklistCards,
      ): Promise<Awaited<ReturnType<typeof checklists.getChecklistCards>>> =>
        checklists.getChecklistCards(client, parameters),
      getChecklistItems: <const P extends Params.GetChecklistItems>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof checklists.getChecklistItems<P>>>> =>
        checklists.getChecklistItems(client, parameters),
      getChecklistItem: <const P extends Params.GetChecklistItem>(
        parameters: P,
      ): ReturnType<typeof checklists.getChecklistItem<P>> => checklists.getChecklistItem(client, parameters),
    },
    customFields: {
      getCustomField: (parameters: Params.GetCustomField): ReturnType<typeof customFields.getCustomField> =>
        customFields.getCustomField(client, parameters),
      getCustomFieldOptions: (
        parameters: Params.GetCustomFieldOptions,
      ): Promise<Awaited<ReturnType<typeof customFields.getCustomFieldOptions>>> =>
        customFields.getCustomFieldOptions(client, parameters),
      getCustomFieldOption: (
        parameters: Params.GetCustomFieldOption,
      ): ReturnType<typeof customFields.getCustomFieldOption> => customFields.getCustomFieldOption(client, parameters),
    },
    emoji: {
      getEmoji: (parameters?: Params.GetEmoji): ReturnType<typeof emoji.getEmoji> => emoji.getEmoji(client, parameters),
    },
    enterprises: {
      getEnterprise: <const P extends Params.GetEnterprise>(
        parameters: P,
      ): ReturnType<typeof enterprises.getEnterprise<P>> => enterprises.getEnterprise(client, parameters),
      getEnterpriseAuditLog: (
        parameters: Params.GetEnterpriseAuditLog,
      ): Promise<Awaited<ReturnType<typeof enterprises.getEnterpriseAuditLog>>> =>
        enterprises.getEnterpriseAuditLog(client, parameters),
      getEnterpriseAdmins: <const P extends Params.GetEnterpriseAdmins>(
        parameters: P,
      ): ReturnType<typeof enterprises.getEnterpriseAdmins<P>> => enterprises.getEnterpriseAdmins(client, parameters),
      getEnterpriseSignUpUrl: (
        parameters: Params.GetEnterpriseSignUpUrl,
      ): ReturnType<typeof enterprises.getEnterpriseSignUpUrl> =>
        enterprises.getEnterpriseSignUpUrl(client, parameters),
      getUser: (parameters: Params.GetUser): Promise<Awaited<ReturnType<typeof enterprises.getUser>>> =>
        enterprises.getUser(client, parameters),
      getEnterpriseMembers: <const P extends Params.GetEnterpriseMembers>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof enterprises.getEnterpriseMembers<P>>>> =>
        enterprises.getEnterpriseMembers(client, parameters),
      getEnterpriseMember: <const P extends Params.GetEnterpriseMember>(
        parameters: P,
      ): ReturnType<typeof enterprises.getEnterpriseMember<P>> => enterprises.getEnterpriseMember(client, parameters),
      getEnterpriseTransferrableOrganization: (
        parameters: Params.GetEnterpriseTransferrableOrganization,
      ): ReturnType<typeof enterprises.getEnterpriseTransferrableOrganization> =>
        enterprises.getEnterpriseTransferrableOrganization(client, parameters),
      getEnterpriseBulkTransferrableOrganizations: (
        parameters: Params.GetEnterpriseBulkTransferrableOrganizations,
      ): Promise<Awaited<ReturnType<typeof enterprises.getEnterpriseBulkTransferrableOrganizations>>> =>
        enterprises.getEnterpriseBulkTransferrableOrganizations(client, parameters),
      getEnterpriseClaimableOrganizations: (
        parameters: Params.GetEnterpriseClaimableOrganizations,
      ): Promise<Awaited<ReturnType<typeof enterprises.getEnterpriseClaimableOrganizations>>> =>
        enterprises.getEnterpriseClaimableOrganizations(client, parameters),
      getEnterprisePendingOrganizations: (
        parameters: Params.GetEnterprisePendingOrganizations,
      ): Promise<Awaited<ReturnType<typeof enterprises.getEnterprisePendingOrganizations>>> =>
        enterprises.getEnterprisePendingOrganizations(client, parameters),
      getEnterpriseOrganizations: <const P extends Params.GetEnterpriseOrganizations>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof enterprises.getEnterpriseOrganizations<P>>>> =>
        enterprises.getEnterpriseOrganizations(client, parameters),
      getEnterpriseBulkOrganizations: (
        parameters: Params.GetEnterpriseBulkOrganizations,
      ): Promise<Awaited<ReturnType<typeof enterprises.getEnterpriseBulkOrganizations>>> =>
        enterprises.getEnterpriseBulkOrganizations(client, parameters),
    },
    labels: {
      getLabel: <const P extends Params.GetLabel>(parameters: P): ReturnType<typeof labels.getLabel<P>> =>
        labels.getLabel(client, parameters),
    },
    lists: {
      getList: <const P extends Params.GetList>(parameters: P): ReturnType<typeof lists.getList<P>> =>
        lists.getList(client, parameters),
      getListActions: <const P extends Params.GetListActions>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof lists.getListActions<P>>>> => lists.getListActions(client, parameters),
      getListBoard: <const P extends Params.GetListBoard>(parameters: P): ReturnType<typeof lists.getListBoard<P>> =>
        lists.getListBoard(client, parameters),
      getListCards: <const P extends Params.GetListCards>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof lists.getListCards<P>>>> => lists.getListCards(client, parameters),
    },
    members: {
      getMember: <const P extends Params.GetMember>(parameters: P): ReturnType<typeof members.getMember<P>> =>
        members.getMember(client, parameters),
      getMemberField: <T = unknown>(parameters: Params.GetMemberField): ReturnType<typeof members.getMemberField<T>> =>
        members.getMemberField<T>(client, parameters),
      getMemberActions: <const P extends Params.GetMemberActions>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof members.getMemberActions<P>>>> =>
        members.getMemberActions(client, parameters),
      getMemberBoardBackgrounds: (
        parameters: Params.GetMemberBoardBackgrounds,
      ): Promise<Awaited<ReturnType<typeof members.getMemberBoardBackgrounds>>> =>
        members.getMemberBoardBackgrounds(client, parameters),
      getMemberBoardBackground: <const P extends Params.GetMemberBoardBackground>(
        parameters: P,
      ): ReturnType<typeof members.getMemberBoardBackground<P>> => members.getMemberBoardBackground(client, parameters),
      getMemberBoardStars: (
        parameters: Params.GetMemberBoardStars,
      ): Promise<Awaited<ReturnType<typeof members.getMemberBoardStars>>> =>
        members.getMemberBoardStars(client, parameters),
      getMemberBoardStar: (parameters: Params.GetMemberBoardStar): ReturnType<typeof members.getMemberBoardStar> =>
        members.getMemberBoardStar(client, parameters),
      getMemberBoards: <const P extends Params.GetMemberBoards>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof members.getMemberBoards<P>>>> => members.getMemberBoards(client, parameters),
      getMemberInvitedBoards: <const P extends Params.GetMemberInvitedBoards>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof members.getMemberInvitedBoards<P>>>> =>
        members.getMemberInvitedBoards(client, parameters),
      getMemberCards: <const P extends Params.GetMemberCards>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof members.getMemberCards<P>>>> => members.getMemberCards(client, parameters),
      getMemberCustomBoardBackgrounds: (
        parameters: Params.GetMemberCustomBoardBackgrounds,
      ): Promise<Awaited<ReturnType<typeof members.getMemberCustomBoardBackgrounds>>> =>
        members.getMemberCustomBoardBackgrounds(client, parameters),
      getMemberCustomBoardBackground: (
        parameters: Params.GetMemberCustomBoardBackground,
      ): ReturnType<typeof members.getMemberCustomBoardBackground> =>
        members.getMemberCustomBoardBackground(client, parameters),
      getMemberCustomEmojis: (
        parameters: Params.GetMemberCustomEmojis,
      ): Promise<Awaited<ReturnType<typeof members.getMemberCustomEmojis>>> =>
        members.getMemberCustomEmojis(client, parameters),
      getMemberCustomEmoji: <const P extends Params.GetMemberCustomEmoji>(
        parameters: P,
      ): ReturnType<typeof members.getMemberCustomEmoji<P>> => members.getMemberCustomEmoji(client, parameters),
      getMemberCustomStickers: (
        parameters: Params.GetMemberCustomStickers,
      ): Promise<Awaited<ReturnType<typeof members.getMemberCustomStickers>>> =>
        members.getMemberCustomStickers(client, parameters),
      getMemberCustomSticker: <const P extends Params.GetMemberCustomSticker>(
        parameters: P,
      ): ReturnType<typeof members.getMemberCustomSticker<P>> => members.getMemberCustomSticker(client, parameters),
      getMemberNotifications: <const P extends Params.GetMemberNotifications>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof members.getMemberNotifications<P>>>> =>
        members.getMemberNotifications(client, parameters),
      getMemberOrganizations: <const P extends Params.GetMemberOrganizations>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof members.getMemberOrganizations<P>>>> =>
        members.getMemberOrganizations(client, parameters),
      getMemberInvitedOrganizations: <const P extends Params.GetMemberInvitedOrganizations>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof members.getMemberInvitedOrganizations<P>>>> =>
        members.getMemberInvitedOrganizations(client, parameters),
      getMemberSavedSearches: (
        parameters: Params.GetMemberSavedSearches,
      ): Promise<Awaited<ReturnType<typeof members.getMemberSavedSearches>>> =>
        members.getMemberSavedSearches(client, parameters),
      getMemberSavedSearch: (
        parameters: Params.GetMemberSavedSearch,
      ): ReturnType<typeof members.getMemberSavedSearch> => members.getMemberSavedSearch(client, parameters),
      getMemberTokens: (
        parameters: Params.GetMemberTokens,
      ): Promise<Awaited<ReturnType<typeof members.getMemberTokens>>> => members.getMemberTokens(client, parameters),
      getMemberNotificationChannelSettings: (
        parameters: Params.GetMemberNotificationChannelSettings,
      ): Promise<Awaited<ReturnType<typeof members.getMemberNotificationChannelSettings>>> =>
        members.getMemberNotificationChannelSettings(client, parameters),
      getMemberNotificationChannelSetting: (
        parameters: Params.GetMemberNotificationChannelSetting,
      ): ReturnType<typeof members.getMemberNotificationChannelSetting> =>
        members.getMemberNotificationChannelSetting(client, parameters),
      /** @experimental */
      getMemberPluginData: (parameters: {
        id: string;
      }): Promise<Awaited<ReturnType<typeof members.getMemberPluginData>>> =>
        members.getMemberPluginData(client, parameters),
    },
    notifications: {
      getNotification: <const P extends Params.GetNotification>(
        parameters: P,
      ): ReturnType<typeof notifications.getNotification<P>> => notifications.getNotification(client, parameters),
      getNotificationField: <T = unknown>(
        parameters: Params.GetNotificationField,
      ): ReturnType<typeof notifications.getNotificationField<T>> =>
        notifications.getNotificationField<T>(client, parameters),
      getNotificationBoard: <const P extends Params.GetNotificationBoard>(
        parameters: P,
      ): ReturnType<typeof notifications.getNotificationBoard<P>> =>
        notifications.getNotificationBoard(client, parameters),
      getNotificationCard: <const P extends Params.GetNotificationCard>(
        parameters: P,
      ): ReturnType<typeof notifications.getNotificationCard<P>> =>
        notifications.getNotificationCard(client, parameters),
      getNotificationList: <const P extends Params.GetNotificationList>(
        parameters: P,
      ): ReturnType<typeof notifications.getNotificationList<P>> =>
        notifications.getNotificationList(client, parameters),
      getNotificationMember: <const P extends Params.GetNotificationMember>(
        parameters: P,
      ): ReturnType<typeof notifications.getNotificationMember<P>> =>
        notifications.getNotificationMember(client, parameters),
      getNotificationCreator: <const P extends Params.GetNotificationCreator>(
        parameters: P,
      ): ReturnType<typeof notifications.getNotificationCreator<P>> =>
        notifications.getNotificationCreator(client, parameters),
      getNotificationOrganization: <const P extends Params.GetNotificationOrganization>(
        parameters: P,
      ): ReturnType<typeof notifications.getNotificationOrganization<P>> =>
        notifications.getNotificationOrganization(client, parameters),
    },
    organizations: {
      getOrganization: (parameters: Params.GetOrganization): ReturnType<typeof organizations.getOrganization> =>
        organizations.getOrganization(client, parameters),
      getOrganizationField: <T = unknown>(
        parameters: Params.GetOrganizationField,
      ): ReturnType<typeof organizations.getOrganizationField<T>> =>
        organizations.getOrganizationField<T>(client, parameters),
      getOrganizationActions: <const P extends Params.GetOrganizationActions>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof organizations.getOrganizationActions<P>>>> =>
        organizations.getOrganizationActions(client, parameters),
      getOrganizationBoards: <const P extends Params.GetOrganizationBoards>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof organizations.getOrganizationBoards<P>>>> =>
        organizations.getOrganizationBoards(client, parameters),
      getOrganizationExports: (
        parameters: Params.GetOrganizationExports,
      ): Promise<Awaited<ReturnType<typeof organizations.getOrganizationExports>>> =>
        organizations.getOrganizationExports(client, parameters),
      getOrganizationMembers: (
        parameters: Params.GetOrganizationMembers,
      ): Promise<Awaited<ReturnType<typeof organizations.getOrganizationMembers>>> =>
        organizations.getOrganizationMembers(client, parameters),
      getOrganizationMemberships: (
        parameters: Params.GetOrganizationMemberships,
      ): Promise<Awaited<ReturnType<typeof organizations.getOrganizationMemberships>>> =>
        organizations.getOrganizationMemberships(client, parameters),
      getOrganizationMembership: (
        parameters: Params.GetOrganizationMembership,
      ): ReturnType<typeof organizations.getOrganizationMembership> =>
        organizations.getOrganizationMembership(client, parameters),
      getOrganizationPluginData: (
        parameters: Params.GetOrganizationPluginData,
      ): Promise<Awaited<ReturnType<typeof organizations.getOrganizationPluginData>>> =>
        organizations.getOrganizationPluginData(client, parameters),
      getOrganizationTags: (
        parameters: Params.GetOrganizationTags,
      ): Promise<Awaited<ReturnType<typeof organizations.getOrganizationTags>>> =>
        organizations.getOrganizationTags(client, parameters),
      getOrganizationNewBillableGuests: (
        parameters: Params.GetOrganizationNewBillableGuests,
      ): ReturnType<typeof organizations.getOrganizationNewBillableGuests> =>
        organizations.getOrganizationNewBillableGuests(client, parameters),
    },
    plugins: {
      getPlugin: (parameters: Params.GetPlugin): ReturnType<typeof plugins.getPlugin> =>
        plugins.getPlugin(client, parameters),
      getPluginMemberPrivacyCompliance: (
        parameters: Params.GetPluginMemberPrivacyCompliance,
      ): ReturnType<typeof plugins.getPluginMemberPrivacyCompliance> =>
        plugins.getPluginMemberPrivacyCompliance(client, parameters),
    },
    search: {
      search: <const P extends Params.Search>(parameters: P): ReturnType<typeof search.search<P>> =>
        search.search(client, parameters),
      searchMembers: (parameters: Params.SearchMembers): Promise<Awaited<ReturnType<typeof search.searchMembers>>> =>
        search.searchMembers(client, parameters),

      searchCards: <const P extends Omit<Params.Search, 'modelTypes'>>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof search.searchCards<P>>>> => search.searchCards(client, parameters),

      searchBoards: <const P extends Omit<Params.Search, 'modelTypes'>>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof search.searchBoards<P>>>> => search.searchBoards(client, parameters),

      searchOrganizations: <const P extends Omit<Params.Search, 'modelTypes'>>(
        parameters: P,
      ): Promise<Awaited<ReturnType<typeof search.searchOrganizations<P>>>> =>
        search.searchOrganizations(client, parameters),
    },
    tokens: {
      getToken: <const P extends Params.GetToken>(parameters: P): ReturnType<typeof tokens.getToken<P>> =>
        tokens.getToken(client, parameters),
      getTokenMember: <const P extends Params.GetTokenMember>(
        parameters: P,
      ): ReturnType<typeof tokens.getTokenMember<P>> => tokens.getTokenMember(client, parameters),
      getTokenWebhooks: (
        parameters: Params.GetTokenWebhooks,
      ): Promise<Awaited<ReturnType<typeof tokens.getTokenWebhooks>>> => tokens.getTokenWebhooks(client, parameters),
      getTokenWebhook: (parameters: Params.GetTokenWebhook): ReturnType<typeof tokens.getTokenWebhook> =>
        tokens.getTokenWebhook(client, parameters),
    },
    webhooks: {
      getWebhook: (parameters: Params.GetWebhook): ReturnType<typeof webhooks.getWebhook> =>
        webhooks.getWebhook(client, parameters),
      getWebhookField: <T = unknown>(
        parameters: Params.GetWebhookField,
      ): ReturnType<typeof webhooks.getWebhookField<T>> => webhooks.getWebhookField<T>(client, parameters),
    },
  };
}

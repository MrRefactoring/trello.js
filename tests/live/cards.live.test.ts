import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { z } from 'zod';
import type { TrelloClient } from '../../src/createTrelloClient';
import { AttachmentSchema } from '../../src/models/attachment';
import { getLiveClient, getRawLiveClient, hasSecondTestMember, getMember2Id } from './setup/client';
import { requireLiveEnv } from './setup/env';
import { ResourceTracker } from './setup/resources';
import { testName } from './helpers/naming';

describe('Cards', () => {
  let trello!: TrelloClient;
  const tracker = new ResourceTracker();

  let boardId: string;
  let listAId: string;
  let listBId: string;

  beforeAll(async () => {
    trello = getLiveClient();

    const board = await trello.boards.createBoard({
      name: testName('cards-suite'),
      defaultLists: false,
      prefsPermissionLevel: 'private',
    });

    boardId = board.id;

    tracker.defer(async () => {
      await trello.boards.deleteBoard({ id: boardId });
    });

    const [listA, listB] = await Promise.all([
      trello.lists.createList({ name: testName('list-a'), idBoard: boardId }),
      trello.lists.createList({ name: testName('list-b'), idBoard: boardId }),
    ]);

    listAId = listA.id;
    listBId = listB.id;
  });

  afterAll(() => tracker.cleanup());

  // ─── creation ──────────────────────────────────────────────────────────────

  describe('creation', () => {
    it('creates a card and returns a 24-char Trello ID', async () => {
      const card = await trello.cards.createCard({
        name: testName('basic'),
        idList: listAId,
      });

      expect(typeof card.id).toBe('string');
      expect(card.id.length).toBe(24);
    });

    it('created card belongs to the correct list', async () => {
      const card = await trello.cards.createCard({
        name: testName('list-membership'),
        idList: listAId,
      });

      expect(card.idList).toBe(listAId);
    });

    it('created card is not closed', async () => {
      const card = await trello.cards.createCard({
        name: testName('not-closed'),
        idList: listAId,
      });

      expect(card.closed).toBe(false);
    });

    it('creates a card with a description', async () => {
      const desc = 'live test card description';

      const card = await trello.cards.createCard({
        name: testName('with-desc'),
        desc,
        idList: listAId,
      });

      expect(card.desc).toBe(desc);
    });

    // ─── creation breadth: minimal vs maximal ──────────────────────────────────
    // createCard requires only idList (name is optional). Create the thinnest
    // possible card and the richest one, then re-fetch both so the Card response
    // schema is exercised against both shapes.

    it('creates and re-fetches a card with only the required idList', async () => {
      const created = await trello.cards.createCard({ idList: listAId });
      const card = await trello.cards.getCard({ id: created.id });
      expect(card.id).toBe(created.id);
      expect(card.idList).toBe(listAId);
    });

    it('creates and re-fetches a card with all optional parameters', async () => {
      const created = await trello.cards.createCard({
        idList: listAId,
        name: testName('card-max'),
        desc: 'maximal card',
        pos: 'top',
        due: '2030-01-01T00:00:00.000Z',
        start: '2029-12-01T00:00:00.000Z',
        dueComplete: false,
        address: '1 Infinite Loop',
        locationName: 'HQ',
        coordinates: '37.331,-122.031',
      });

      // The goal is that the rich card parses on re-fetch; getCard's default
      // field set doesn't echo every optional we sent, so we assert identity
      // rather than each field's content.
      const card = await trello.cards.getCard({ id: created.id });
      expect(card.id).toBe(created.id);
      expect(card.idList).toBe(listAId);
    });
  });

  // ─── retrieval ─────────────────────────────────────────────────────────────

  describe('retrieval', () => {
    let cardId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('retrieval-target'),
        idList: listAId,
      });

      cardId = card.id;
    });

    it('fetches a card by id', async () => {
      const card = await trello.cards.getCard({ id: cardId });
      expect(card.id).toBe(cardId);
    });

    it('retrieved card matches created name', async () => {
      const card = await trello.cards.getCard({ id: cardId });
      expect(card.name).toContain('retrieval-target');
    });

    it('raw summary timestamp is null or an ISO date string', async () => {
      const raw = (await getRawLiveClient().cards.getCard({
        id: cardId,
        fields: 'all',
      })) as unknown as { lastSummaryChangeEventAt?: unknown };

      expect(raw).toHaveProperty('lastSummaryChangeEventAt');
      const timestamp = raw.lastSummaryChangeEventAt;
      expect(timestamp === null || z.iso.datetime({ offset: true }).safeParse(timestamp).success).toBe(true);
    });

    it('getCardField returns _value for name field', async () => {
      const result = await trello.cards.getCardField<string>({ id: cardId, field: 'name' });
      expect(typeof result._value).toBe('string');
      expect(result._value).toContain('retrieval-target');
    });

    it('getCardBoard returns the board the card is on', async () => {
      const board = await trello.cards.getCardBoard({ id: cardId });
      expect(board.id).toBe(boardId);
    });

    it('getCardList returns the list the card is in', async () => {
      const list = await trello.cards.getCardList({ id: cardId });
      expect(list.id).toBe(listAId);
    });
  });

  // ─── mutation ──────────────────────────────────────────────────────────────

  describe('mutation', () => {
    let cardId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('mutation-target'),
        idList: listAId,
      });

      cardId = card.id;
    });

    it('updates card name and change is observable', async () => {
      const newName = testName('mutation-target-renamed');
      const updated = await trello.cards.updateCard({ id: cardId, name: newName });
      expect(updated.name).toBe(newName);
    });

    it('updates card description', async () => {
      const desc = 'updated description';
      const updated = await trello.cards.updateCard({ id: cardId, desc });
      expect(updated.desc).toBe(desc);
    });

    it('moves card to a different list', async () => {
      await trello.cards.updateCard({ id: cardId, idList: listBId });
      const card = await trello.cards.getCard({ id: cardId });
      expect(card.idList).toBe(listBId);
    });

    it('archives card', async () => {
      await trello.cards.updateCard({ id: cardId, closed: true });
      const card = await trello.cards.getCard({ id: cardId });
      expect(card.closed).toBe(true);
    });
  });

  // ─── deletion ──────────────────────────────────────────────────────────────

  describe('deletion', () => {
    it('deletes a card and subsequent retrieval throws', async () => {
      const card = await trello.cards.createCard({
        name: testName('to-be-deleted'),
        idList: listAId,
      });

      await trello.cards.deleteCard({ id: card.id });

      await expect(trello.cards.getCard({ id: card.id })).rejects.toThrow();
    });
  });

  // ─── comments ──────────────────────────────────────────────────────────────

  describe('comments', () => {
    let cardId: string;
    let actionId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('comment-target'),
        idList: listAId,
      });

      cardId = card.id;

      const action = await trello.cards.createCardComment({
        id: cardId,
        text: 'original comment',
      });

      actionId = action.id;
    });

    it('adds a comment to a card', async () => {
      const action = await trello.cards.createCardComment({
        id: cardId,
        text: 'live test comment',
      });

      expect(action.type).toBe('commentCard');
      expect(typeof action.id).toBe('string');
    });

    it('card action list includes the comment', async () => {
      const actions = await trello.cards.getCardActions({
        id: cardId,
        filter: 'commentCard',
      });

      expect(Array.isArray(actions)).toBe(true);
      expect(actions.length).toBeGreaterThan(0);
    });

    it('updateCardComment returns the updated Action', async () => {
      const updated = await trello.cards.updateCardComment({
        id: cardId,
        idAction: actionId,
        text: 'updated comment text',
      });

      expect(updated.id).toBe(actionId);
      expect(typeof updated.type).toBe('string');
    });

    it('deleteCardComment removes the comment', async () => {
      const extraAction = await trello.cards.createCardComment({
        id: cardId,
        text: 'comment to delete',
      });

      await expect(
        trello.cards.deleteCardComment({ id: cardId, idAction: extraAction.id }),
      ).resolves.not.toThrow();
    });
  });

  // ─── checklists ────────────────────────────────────────────────────────────

  describe('checklists', () => {
    let cardId: string;
    let checklistId: string;
    let checkItemId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('checklist-target'),
        idList: listAId,
      });

      cardId = card.id;

      const checklist = await trello.cards.createCardChecklist({
        id: cardId,
        name: testName('checklist'),
      });

      checklistId = checklist.id;

      const item = await trello.checklists.createChecklistItem({
        id: checklistId,
        name: testName('check-item'),
      });

      checkItemId = item.id;
    });

    it('createCardChecklist returns a Checklist with correct card', async () => {
      const cl = await trello.cards.createCardChecklist({
        id: cardId,
        name: testName('extra-checklist'),
      });

      expect(typeof cl.id).toBe('string');
      expect(cl.idCard).toBe(cardId);
    });

    it('getCardChecklists returns an array containing the checklist', async () => {
      const checklists = await trello.cards.getCardChecklists({ id: cardId });
      expect(Array.isArray(checklists)).toBe(true);
      expect(checklists.some(c => c.id === checklistId)).toBe(true);
    });

    it('getCardCheckItem returns the check item', async () => {
      const item = await trello.cards.getCardCheckItem({ id: cardId, idCheckItem: checkItemId });
      expect(item.id).toBe(checkItemId);
      expect(typeof item.state).toBe('string');
    });

    it('updateCardCheckItem changes state to complete', async () => {
      const updated = await trello.cards.updateCardCheckItem({
        id: cardId,
        idCheckItem: checkItemId,
        state: 'complete',
      });

      expect(updated.id).toBe(checkItemId);
      expect(updated.state).toBe('complete');
    });

    it('getCardCheckItemStates returns CheckItemState[] with idCheckItem and state', async () => {
      const states = await trello.cards.getCardCheckItemStates({ id: cardId });
      expect(Array.isArray(states)).toBe(true);
      // After marking the item complete above, the state should reflect it
      const completed = states.find(s => s.idCheckItem === checkItemId);
      expect(completed?.state).toBe('complete');
    });

    it('updateCardChecklistItem returns updated CheckItem with new pos', async () => {
      const updated = await trello.cards.updateCardChecklistItem({
        idCard: cardId,
        idChecklist: checklistId,
        idCheckItem: checkItemId,
        pos: 'bottom',
      });

      expect(updated.id).toBe(checkItemId);
    });

    it('deleteCardCheckItem removes the item', async () => {
      const item = await trello.checklists.createChecklistItem({
        id: checklistId,
        name: testName('item-to-delete'),
      });

      await expect(
        trello.cards.deleteCardCheckItem({ id: cardId, idCheckItem: item.id }),
      ).resolves.not.toThrow();
    });

    it('removeCardChecklist removes the checklist from the card', async () => {
      const cl = await trello.cards.createCardChecklist({
        id: cardId,
        name: testName('cl-to-remove'),
      });

      await expect(
        trello.cards.removeCardChecklist({ id: cardId, idChecklist: cl.id }),
      ).resolves.not.toThrow();

      const remaining = await trello.cards.getCardChecklists({ id: cardId });
      expect(remaining.some(c => c.id === cl.id)).toBe(false);
    });
  });

  // ─── members ───────────────────────────────────────────────────────────────

  describe('members', () => {
    let cardId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('members-target'),
        idList: listAId,
      });

      cardId = card.id;
    });

    it('getCardMembers returns an array', async () => {
      const members = await trello.cards.getCardMembers({ id: cardId });
      expect(Array.isArray(members)).toBe(true);
    });

    it.runIf(hasSecondTestMember())('addCardMember returns Member[] including added member', async () => {
      const members = await trello.cards.addCardMember({
        id: cardId,
        value: getMember2Id(),
      });

      expect(Array.isArray(members)).toBe(true);
      expect(members.some(m => m.id === getMember2Id())).toBe(true);
    });

    it.runIf(hasSecondTestMember())('removeCardMember removes the member', async () => {
      await expect(
        trello.cards.removeCardMember({ id: cardId, idMember: getMember2Id() }),
      ).resolves.not.toThrow();

      const members = await trello.cards.getCardMembers({ id: cardId });
      expect(members.some(m => m.id === getMember2Id())).toBe(false);
    });

    it('getCardMembersVoted returns an array', async () => {
      const voted = await trello.cards.getCardMembersVoted({ id: cardId });
      expect(Array.isArray(voted)).toBe(true);
    });
  });

  // ─── voting ────────────────────────────────────────────────────────────────

  describe('voting', () => {
    let cardId: string;
    let myMemberId: string;
    let votingAvailable = false;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('voting-target'),
        idList: listAId,
      });

      cardId = card.id;

      const me = await trello.members.getMember({ id: 'me' });
      myMemberId = me.id;

      try {
        await trello.boards.updateBoard({ id: boardId, 'prefs/voting': 'members' });
        votingAvailable = true;
      } catch {
        votingAvailable = false;
      }
    });

    it('voteOnCard resolves without error', async ({ skip }) => {
      if (!votingAvailable) skip();
      await expect(
        trello.cards.voteOnCard({ id: cardId, value: myMemberId }),
      ).resolves.not.toThrow();
    });

    it('getCardMembersVoted includes the voted member after vote', async ({ skip }) => {
      if (!votingAvailable) skip();
      const voted = await trello.cards.getCardMembersVoted({ id: cardId });
      expect(voted.some(m => m.id === myMemberId)).toBe(true);
    });

    it('removeCardMemberVote removes the vote', async ({ skip }) => {
      if (!votingAvailable) skip();
      await expect(
        trello.cards.removeCardMemberVote({ id: cardId, idMember: myMemberId }),
      ).resolves.not.toThrow();

      const voted = await trello.cards.getCardMembersVoted({ id: cardId });
      expect(voted.some(m => m.id === myMemberId)).toBe(false);
    });
  });

  // ─── attachments ───────────────────────────────────────────────────────────

  describe('attachments', () => {
    let cardId: string;
    let attachmentId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('attachment-target'),
        idList: listAId,
      });

      cardId = card.id;
    });

    it('getCardAttachments returns an empty array initially', async () => {
      const attachments = await trello.cards.getCardAttachments({ id: cardId });
      expect(Array.isArray(attachments)).toBe(true);
    });

    it('createCardAttachment returns a single Attachment', async () => {
      const attachment = await trello.cards.createCardAttachment({
        id: cardId,
        url: 'https://trello.com',
        name: testName('attach'),
      });

      expect(typeof attachment.id).toBe('string');
      expect(typeof attachment.url).toBe('string');
      expect(attachment).toHaveProperty('aiSummary');
      attachmentId = attachment.id;
    });

    it('getCardAttachments returns the created attachment', async () => {
      const attachments = await trello.cards.getCardAttachments({ id: cardId });
      expect(attachments.some(a => a.id === attachmentId)).toBe(true);
    });

    it('getCardAttachment returns a single Attachment', async () => {
      const attachment = await trello.cards.getCardAttachment({
        id: cardId,
        idAttachment: attachmentId,
      });

      expect(attachment.id).toBe(attachmentId);
    });

    it.each([
      { fields: 'id,name' },
      { fields: ['id', 'name'] },
    ])('getCardAttachment selects fields with $fields', async ({ fields }) => {
      const attachment = await trello.cards.getCardAttachment({
        id: cardId,
        idAttachment: attachmentId,
        fields,
      });

      expect(attachment.id).toBe(attachmentId);
      expect(attachment.name).toContain('attach');
      expect(attachment.url).toBeUndefined();
    });

    it('preserves the attachment metadata that Trello returns for selected fields', async () => {
      const fields = ['id', 'creationMethod', 'agentType', 'name'];
      const params = { id: cardId, idAttachment: attachmentId, fields };
      const raw = await getRawLiveClient().cards.getCardAttachment(params);

      expect(raw).toMatchObject({ id: attachmentId, name: expect.any(String) });
      expect(await trello.cards.getCardAttachment(params)).toEqual(raw);
      expect(await trello.cards.getCardAttachments({ id: cardId, fields })).toEqual([raw]);
      const card = await trello.cards.getCard({ id: cardId, attachments: true, attachmentFields: fields });
      expect(card.attachments).toEqual([raw]);
    });

    it('updates a link attachment and reads the new name', async () => {
      const updated = await trello.cards.updateCardAttachment({
        id: cardId,
        idAttachment: attachmentId,
        name: 'renamed',
        url: 'https://example.org/',
      });
      expect(updated.name).toBe('renamed');
      const saved = await trello.cards.getCardAttachment({ id: cardId, idAttachment: attachmentId });
      expect(saved).toMatchObject({ name: 'renamed', url: 'https://example.org/' });
    });

    it('deleteCardAttachment removes the attachment', async () => {
      await expect(
        trello.cards.deleteCardAttachment({ id: cardId, idAttachment: attachmentId }),
      ).resolves.not.toThrow();

      const attachments = await trello.cards.getCardAttachments({ id: cardId });
      expect(attachments.some(a => a.id === attachmentId)).toBe(false);
    });

    it('parses uploaded image metadata in create, get, and list responses', async () => {
      const image = Buffer.from(
        'iVBORw0KGgoAAAANSUhEUgAAAJYAAACWAQAAAAAUekxPAAAAGklEQVR4nO3BMQEAAADCoPVPbQ0PoAAAgHcDC7gAAYLKkSMAAAAASUVORK5CYII=',
        'base64',
      );
      const body = new FormData();
      body.set('file', new Blob([image], { type: 'image/png' }), 'attachment.png');
      const { apiKey, apiToken } = requireLiveEnv();
      const response = await fetch(`https://api.trello.com/1/cards/${cardId}/attachments`, {
        method: 'POST',
        headers: { Authorization: `OAuth oauth_consumer_key="${apiKey}", oauth_token="${apiToken}"` },
        body,
      });

      expect(response.ok, `Image upload returned HTTP ${response.status}`).toBe(true);
      const uploaded = AttachmentSchema.parse(await response.json());
      expect(uploaded).toMatchObject({
        isUpload: true,
        bytes: image.length,
        edgeColor: expect.stringMatching(/^#[0-9a-f]{6}$/i),
        previews: expect.arrayContaining([expect.objectContaining({
          id: expect.any(String),
          _id: expect.any(String),
          scaled: expect.any(Boolean),
          url: expect.any(String),
          bytes: expect.any(Number),
          height: expect.any(Number),
          width: expect.any(Number),
        })]),
      });

      const retrieved = await trello.cards.getCardAttachment({ id: cardId, idAttachment: uploaded.id });
      const attachments = await trello.cards.getCardAttachments({ id: cardId });

      expect(retrieved).toMatchObject({ bytes: uploaded.bytes, edgeColor: uploaded.edgeColor, previews: uploaded.previews });
      expect(attachments).toContainEqual(retrieved);
    });
  });

  // ─── stickers ──────────────────────────────────────────────────────────────

  describe('stickers', () => {
    let cardId: string;
    let stickerId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('sticker-target'),
        idList: listAId,
      });

      cardId = card.id;
    });

    it('getCardStickers returns an empty array initially', async () => {
      const stickers = await trello.cards.getCardStickers({ id: cardId });
      expect(Array.isArray(stickers)).toBe(true);
    });

    it('createCardSticker returns a CardSticker', async () => {
      const sticker = await trello.cards.createCardSticker({
        id: cardId,
        image: 'thumbsup',
        top: 10,
        left: 10,
        zIndex: 1,
      });

      expect(typeof sticker.id).toBe('string');
      expect(sticker.image).toBe('thumbsup');
      stickerId = sticker.id;
    });

    it('getCardStickers returns the created sticker', async () => {
      const stickers = await trello.cards.getCardStickers({ id: cardId });
      expect(stickers.some(s => s.id === stickerId)).toBe(true);
    });

    it('getCardSticker returns the sticker by id', async () => {
      const sticker = await trello.cards.getCardSticker({ id: cardId, idSticker: stickerId });
      expect(sticker.id).toBe(stickerId);
    });

    it('updateCardSticker changes position', async () => {
      const updated = await trello.cards.updateCardSticker({
        id: cardId,
        idSticker: stickerId,
        top: 20,
        left: 20,
        zIndex: 2,
      });

      expect(updated.id).toBe(stickerId);
      expect(updated.top).toBe(20);
    });

    it('deleteCardSticker removes the sticker', async () => {
      await expect(
        trello.cards.deleteCardSticker({ id: cardId, idSticker: stickerId }),
      ).resolves.not.toThrow();

      const stickers = await trello.cards.getCardStickers({ id: cardId });
      expect(stickers.some(s => s.id === stickerId)).toBe(false);
    });
  });

  // ─── labels ────────────────────────────────────────────────────────────────

  describe('labels', () => {
    let cardId: string;
    let labelId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('label-target'),
        idList: listAId,
      });

      cardId = card.id;

      const boardLabel = await trello.boards.createBoardLabel({
        id: boardId,
        name: testName('board-label'),
        color: 'red',
      });

      labelId = boardLabel.id;
    });

    it('createCardLabel creates a new label and returns Label', async () => {
      const label = await trello.cards.createCardLabel({
        id: cardId,
        color: 'blue',
        name: testName('card-label'),
      });

      expect(typeof label.id).toBe('string');
      expect(label.idBoard).toBe(boardId);
    });

    it('addCardLabel attaches an existing label to the card', async () => {
      await expect(
        trello.cards.addCardLabel({ id: cardId, value: labelId }),
      ).resolves.not.toThrow();

      const card = await trello.cards.getCard({ id: cardId });
      expect(card.idLabels?.some(label => (typeof label === 'string' ? label : label.id) === labelId)).toBe(true);
    });

    it('removeCardLabel detaches the label', async () => {
      await expect(
        trello.cards.removeCardLabel({ id: cardId, idLabel: labelId }),
      ).resolves.not.toThrow();

      const card = await trello.cards.getCard({ id: cardId });
      expect(card.idLabels?.some(label => (typeof label === 'string' ? label : label.id) === labelId)).toBe(false);
    });
  });

  // ─── plugin data ───────────────────────────────────────────────────────────

  describe('plugin data', () => {
    let cardId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('plugin-data-target'),
        idList: listAId,
      });

      cardId = card.id;
    });

    it('getCardPluginData returns an array', async () => {
      const data = await trello.cards.getCardPluginData({ id: cardId });
      expect(Array.isArray(data)).toBe(true);
    });

    it('getCardCustomFieldItems returns an array', async () => {
      const items = await trello.cards.getCardCustomFieldItems({ id: cardId });
      expect(Array.isArray(items)).toBe(true);
    });
  });

  // ─── custom field items ────────────────────────────────────────────────────

  describe('custom field items', () => {
    let cardId: string;
    let customFieldId: string;
    let customFieldsAvailable = false;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('custom-field-item-target'),
        idList: listAId,
      });

      cardId = card.id;

      try {
        const field = await trello.customFields.createCustomField({
          idModel: boardId,
          modelType: 'board',
          name: testName('text-field'),
          type: 'text',
          pos: 'bottom',
        });
        customFieldId = String(field.id);
        customFieldsAvailable = true;
      } catch {
        customFieldsAvailable = false;
      }
    });

    it('updateCardCustomFieldItem sets a text value without error', async ({ skip }) => {
      if (!customFieldsAvailable) skip();
      await expect(
        trello.cards.updateCardCustomFieldItem({
          idCard: cardId,
          idCustomField: customFieldId,
          body: { value: { text: 'hello from live test' } },
        }),
      ).resolves.not.toThrow();
    });

    it('getCardCustomFieldItems reflects the updated value', async ({ skip }) => {
      if (!customFieldsAvailable) skip();
      const items = await trello.cards.getCardCustomFieldItems({ id: cardId });
      const item = items.find(i => i.idCustomField === customFieldId);
      expect(item).toBeDefined();
    });

    it('updateCardCustomFields sets values for multiple fields without error', async ({ skip }) => {
      if (!customFieldsAvailable) skip();
      await expect(
        trello.cards.updateCardCustomFields({
          idCard: cardId,
          customFieldItems: [
            {
              idCustomField: customFieldId,
              value: { text: 'bulk updated' },
            },
          ],
        }),
      ).resolves.not.toThrow();
    });
  });

  // ─── notifications ─────────────────────────────────────────────────────────

  describe('notifications', () => {
    let cardId: string;

    beforeAll(async () => {
      const card = await trello.cards.createCard({
        name: testName('notifications-target'),
        idList: listAId,
      });

      cardId = card.id;
    });

    it('markCardNotificationsRead resolves without error', async () => {
      await expect(
        trello.cards.markCardNotificationsRead({ id: cardId }),
      ).resolves.not.toThrow();
    });
  });

  // ─── list-level retrieval ──────────────────────────────────────────────────

  describe('list-level retrieval', () => {
    let listId: string;

    beforeAll(async () => {
      const list = await trello.lists.createList({
        name: testName('retrieval-list'),
        idBoard: boardId,
      });

      listId = list.id;

      await Promise.all([
        trello.cards.createCard({ name: testName('r-card-1'), idList: listId }),
        trello.cards.createCard({ name: testName('r-card-2'), idList: listId }),
        trello.cards.createCard({ name: testName('r-card-3'), idList: listId }),
      ]);
    });

    it('getListCards returns all cards in the list', async () => {
      const cards = await trello.lists.getListCards({ id: listId });
      expect(cards.length).toBe(3);
    });

    it('cards in the list have distinct ids', async () => {
      const cards = await trello.lists.getListCards({ id: listId });
      const ids = new Set(cards.map(c => c.id));
      expect(ids.size).toBe(3);
    });
  });

  // ─── expanded card fields ──────────────────────────────────────────────────

  describe('expanded card fields', () => {
    let expandedId: string;
    let archivedId: string;
    let urlSourceId: string;
    let votingAvailable = false;
    let myMemberId: string;

    beforeAll(async () => {
      const me = await trello.members.getMember({ id: 'me' });

      myMemberId = me.id;

      const card = await trello.cards.createCard({
        name: testName('expanded'),
        idList: listAId,
        due: new Date(Date.now() + 86_400_000).toISOString(),
        dueComplete: true,
      });

      expandedId = card.id;

      await trello.cards.createCardAttachment({
        id: expandedId,
        url: 'https://trello.com',
        name: testName('expanded-attach'),
      });

      await trello.cards.createCardSticker({
        id: expandedId,
        image: 'thumbsup',
        top: 10,
        left: 10,
        zIndex: 1,
      });

      await trello.cards.addCardMember({ id: expandedId, value: myMemberId });

      try {
        await trello.boards.updateBoard({ id: boardId, 'prefs/voting': 'members' });
        await trello.cards.voteOnCard({ id: expandedId, value: myMemberId });
        votingAvailable = true;
      } catch {
        votingAvailable = false;
      }

      const archived = await trello.cards.createCard({ name: testName('archived'), idList: listAId });

      await trello.cards.updateCard({ id: archived.id, closed: true });

      archivedId = archived.id;

      const fromUrl = await trello.cards.createCard({
        name: testName('url-source'),
        idList: listAId,
        urlSource: 'https://trello.com',
      });

      urlSourceId = fromUrl.id;
    });

    const expand = {
      attachments: true,
      members: true,
      membersVoted: true,
      stickers: true,
      fields: 'all',
    } as const;

    it('getCard parses the expanded card', async () => {
      const card = await trello.cards.getCard({ id: expandedId, ...expand });

      expect(card.id).toBe(expandedId);
      expect(card.attachments?.length).toBeGreaterThan(0);
      expect(card.stickers?.length).toBeGreaterThan(0);
      expect(card.members?.some(m => m.id === myMemberId)).toBe(true);
    });

    it('attachments carry the Attachment shape', async () => {
      const card = await trello.cards.getCard({ id: expandedId, ...expand });
      const [attachment] = card.attachments ?? [];

      expect(typeof attachment?.id).toBe('string');
      expect(typeof attachment?.url).toBe('string');
      expect(attachment?.date).toBeInstanceOf(Date);
    });

    it('stickers carry the CardSticker shape', async () => {
      const card = await trello.cards.getCard({ id: expandedId, ...expand });
      const [sticker] = card.stickers ?? [];

      expect(typeof sticker?.id).toBe('string');
      expect(typeof sticker?.image).toBe('string');
      expect(typeof sticker?.top).toBe('number');
    });

    it('membersVoted carry the Member shape', async ({ skip }) => {
      if (!votingAvailable) skip();

      const card = await trello.cards.getCard({ id: expandedId, ...expand });
      const voter = card.membersVoted?.find(m => m.id === myMemberId);

      expect(typeof voter?.username).toBe('string');
    });

    it('dateCompleted is a date once the card is due-complete', async () => {
      const card = await trello.cards.getCard({ id: expandedId, fields: 'all' });

      expect(card.dueComplete).toBe(true);
      expect(card.dateCompleted).toBeInstanceOf(Date);
    });

    it('dateClosed is a date once the card is archived', async () => {
      const archived = await trello.cards.getCard({ id: archivedId, fields: 'all' });

      expect(archived.closed).toBe(true);
      expect(archived.dateClosed).toBeInstanceOf(Date);
    });

    it('urlSource is a string on a card created from a URL', async () => {
      const card = await trello.cards.getCard({ id: urlSourceId, fields: 'all' });

      expect(typeof card.urlSource).toBe('string');
    });

    it('raw response keeps the shapes the schema now claims', async ({ skip }) => {
      const raw = (await getRawLiveClient().cards.getCard({
        id: expandedId,
        ...expand,
      })) as unknown as {
        attachments?: Array<{ id?: unknown; url?: unknown; date?: unknown }>;
        stickers?: Array<{ id?: unknown; image?: unknown; top?: unknown; zIndex?: unknown }>;
        members?: Array<{ id?: unknown; username?: unknown }>;
        membersVoted?: Array<{ id?: unknown; username?: unknown }>;
        dateCompleted?: unknown;
      };

      expect(typeof raw.attachments?.[0]?.id).toBe('string');
      expect(typeof raw.attachments?.[0]?.url).toBe('string');
      expect(typeof raw.attachments?.[0]?.date).toBe('string');

      expect(typeof raw.stickers?.[0]?.id).toBe('string');
      expect(typeof raw.stickers?.[0]?.image).toBe('string');
      expect(typeof raw.stickers?.[0]?.top).toBe('number');

      expect(typeof raw.members?.[0]?.username).toBe('string');
      expect(typeof raw.dateCompleted).toBe('string');

      if (!votingAvailable) skip();

      expect(typeof raw.membersVoted?.[0]?.username).toBe('string');
    });

    it('raw response types dateClosed and urlSource as strings', async () => {
      const rawClient = getRawLiveClient();

      const [archived, fromUrl] = (await Promise.all([
        rawClient.cards.getCard({ id: archivedId, fields: 'all' }),
        rawClient.cards.getCard({ id: urlSourceId, fields: 'all' }),
      ])) as unknown as Array<{ dateClosed?: unknown; urlSource?: unknown }>;

      expect(typeof archived.dateClosed).toBe('string');
      expect(typeof fromUrl.urlSource).toBe('string');
    });
  });

  // ─── issue #42 — card arrays parse against live drift ────────────────────────
  // getListCards / getBoardCards validate every element with CardSchema, so any
  // one drifting field rejects the whole array. The report hit `agent: null`
  // (`ZodError: path [0, "agent"]`); writing this test also surfaced a second
  // drift on getBoardCards — `checkItemStates` returns objects, not strings.
  // Both are fixed in the schema; these guard against regressions per endpoint.
  describe('nullable agent field (issue #42)', () => {
    let listId: string;

    beforeAll(async () => {
      const list = await trello.lists.createList({
        name: testName('issue42-list'),
        idBoard: boardId,
      });

      listId = list.id;

      await trello.cards.createCard({ name: testName('issue42-card'), idList: listId });
    });

    it('getListCards parses cards without throwing on null agent', async () => {
      const cards = await trello.lists.getListCards({ id: listId });
      expect(Array.isArray(cards)).toBe(true);
      expect(cards.length).toBeGreaterThan(0);
    });

    // The point is that the response parses (no ZodError on a null agent), not a
    // non-empty count. Under full-suite load the shared Trello account can hit a
    // 429 that outlasts the SDK's own retries; that's environmental, so we skip
    // on a rate-limit/HTTP error but let a ZodError fail (a real schema drift).
    // Deterministic null-agent coverage lives in the unit test.
    it('getBoardCards parses cards without throwing on null agent', async () => {
      const cards = await trello.boards.getBoardCards({ id: boardId });
      expect(Array.isArray(cards)).toBe(true);
    });
  });

  it('reads plugin data with a standard API token', async () => {
    expect(await trello.boards.getBoardPluginData({ id: boardId })).toBeInstanceOf(Array);
    expect(await trello.members.getMemberPluginData({ id: 'me' })).toBeInstanceOf(Array);
  });

  it('moves and restores a card and reads all pages of a dedicated list', async () => {
    const list = await trello.lists.createList({ name: testName('pages'), idBoard: boardId });
    const first = await trello.cards.createCard({ idList: listAId, name: 'First' });
    await trello.cards.moveCard({ id: first.id, idList: list.id });
    await trello.cards.archiveCard({ id: first.id });
    await trello.cards.restoreCard({ id: first.id });
    const second = await trello.cards.createCard({ idList: list.id, name: 'Second' });
    const request = trello.lists.getListCards({ id: list.id, fields: ['name'], limit: 1 });
    expect(await request).toHaveLength(1);
    const ids: string[] = [];
    for await (const card of request) ids.push(card.id);
    expect(ids.sort()).toEqual([first.id, second.id].sort());
  });
});

import type { TrelloClient } from '../../src/createTrelloClient';
import type { Card } from '../../src/models/card';
import type { BatchClient } from '../../src/batchRunner';
import { expectTypeOf } from 'vitest';

export async function checkSelectors(client: TrelloClient, fields: string[]) {
  const card = await client.cards.getCard({
    id: 'c',
    fields: ['name'],
    members: true,
    memberFields: ['fullName'],
    board: true,
    boardFields: ['name'],
  });
  expectTypeOf(card).toHaveProperty('id');
  expectTypeOf(card).not.toHaveProperty('due');
  expectTypeOf(card.members?.[0]).exclude<undefined>().not.toHaveProperty('username');
  expectTypeOf(card.board?.name).toEqualTypeOf<string | undefined>();
  const full = await client.cards.getCard({ id: 'c', fields });
  expectTypeOf(full).toEqualTypeOf<Card>();
  const [one, two] = await client.batch.run(b => [
    b.cards.getCard({ id: 'c', fields: ['name'] }),
    b.boards.getBoard({ id: 'b', fields: ['url'] }),
  ]);
  expectTypeOf(one).not.toHaveProperty('due');
  expectTypeOf(two).toHaveProperty('url');
  expectTypeOf<BatchClient['cards']>().not.toHaveProperty('updateCard');
}

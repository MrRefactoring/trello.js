import { expect, it, vi } from 'vitest';
import { createTrelloClient, searchQuery } from '../../src';
import { getBoardCards } from '../../src/api/boards';
import { paginatedResponse } from '../../src/tests';
import type { Client } from '../../src/core';

function setup(...pages: unknown[]) {
  const sendRequest = vi.fn(async () => pages.shift());
  const client = { sendRequest } as Client;
  return { sendRequest, client, api: createTrelloClient(client) };
}
async function collect<T>(stream: AsyncIterable<T>) {
  const values: T[] = [];
  for await (const value of stream) values.push(value);
  return values;
}

it('shares the first request and walks cards by ID', async () => {
  const { client, sendRequest } = setup([{ id: '1' }], [{ id: '2' }], []);
  const cards = getBoardCards(client, { id: 'b', limit: 1 });
  expect(await cards).toEqual([{ id: '1' }]);
  expect(await collect(cards)).toEqual([{ id: '1' }, { id: '2' }]);
  expect(sendRequest).toHaveBeenNthCalledWith(
    2,
    expect.objectContaining({ searchParams: expect.objectContaining({ before: '1', limit: 1 }) }),
  );
});
it('stops on break and does not request another page after abort', async () => {
  const { api, sendRequest } = setup([{ id: '1' }]);
  const controller = new AbortController();
  const cards = api.boards.getBoardCards({ id: 'b' }, { signal: controller.signal });
  for await (const card of cards) {
    expect(card.id).toBe('1');
    break;
  }
  const iterator = cards[Symbol.asyncIterator]();
  await iterator.next();
  controller.abort();
  await expect(iterator.next()).rejects.toMatchObject({ name: 'AbortError' });
  expect(sendRequest).toHaveBeenCalledTimes(1);
});
it('iterates one response and supports typed mock pages', async () => {
  const { api, sendRequest } = setup([{ id: 'l' }]);
  expect(await collect(api.boards.getBoardLabels({ id: 'b' }))).toEqual([{ id: 'l' }]);
  expect(sendRequest).toHaveBeenCalledTimes(1);
  const mock = paginatedResponse([[1], [2, 3]]);
  expect(await mock).toEqual([1]);
  expect(await collect(mock)).toEqual([1, 2, 3]);
});
it('serializes the builder and object and pages only cards', async () => {
  const { api, sendRequest } = setup({ cards: [{ id: 'c' }] }, { cards: [] }, { boards: [] });
  const query = searchQuery().board('My board').member('me').not({ has: 'members' }).sort('due');
  expect(String(query)).toBe('board:"My board" member:me -has:members sort:due');
  expect(await collect(api.search.searchCards({ query }))).toEqual([{ id: 'c' }]);
  expect(sendRequest).toHaveBeenNthCalledWith(
    2,
    expect.objectContaining({
      searchParams: expect.objectContaining({ query: String(query), modelTypes: 'cards', cards_page: 1 }),
    }),
  );
  await api.search.searchBoards({ query: { board: 'My board', not: { is: 'archived' } } });
  expect(sendRequest).toHaveBeenLastCalledWith(
    expect.objectContaining({ searchParams: expect.objectContaining({ query: 'board:"My board" -is:archived' }) }),
  );
});
it('maps semantic names and rejects a conflicting legacy value', async () => {
  const { api, sendRequest } = setup([], [], {});
  await api.cards.addCardMember({ id: 'c', idMember: 'm' });
  await api.cards.addCardMember({ id: 'c', value: 'm' });
  expect(sendRequest.mock.calls[0]).toEqual(sendRequest.mock.calls[1]);
  await expect(api.cards.addCardMember({ id: 'c', idMember: 'm', value: 'other' } as never)).rejects.toThrow();
  await api.cards.archiveCard({ id: 'c' });
  expect(sendRequest).toHaveBeenLastCalledWith(
    expect.objectContaining({ method: 'PUT', searchParams: expect.objectContaining({ closed: true }) }),
  );
});
it('batches GETs in order, parses dates and settles individual errors', async () => {
  const item = { '200': { id: 'c', due: '2026-01-01T00:00:00Z' } };
  const { api, sendRequest } = setup(Array(10).fill(item), [item, { '404': {} }, { '200': {} }]);
  const results = await api.batch.runSettled(b => Array.from({ length: 13 }, () => b.cards.getCard({ id: 'c' })));
  expect(results[0]).toMatchObject({ status: 'fulfilled', value: { due: expect.any(Date) } });
  expect(results.slice(-2).map(r => r.status)).toEqual(['rejected', 'rejected']);
  expect(sendRequest).toHaveBeenCalledTimes(2);
  await expect(api.batch.run(b => [(b.cards as any).archiveCard({ id: 'c' })])).rejects.toThrow();
});
it('preserves batch builder order and rejects missing results', async () => {
  const { api } = setup([{ '200': { id: 'a' } }, { '200': { id: 'b' } }], []);
  expect(
    await api.batch.run(b => {
      const a = b.cards.getCard({ id: 'a' });
      return [b.cards.getCard({ id: 'b' }), a];
    }),
  ).toEqual([{ id: 'b' }, { id: 'a' }]);
  await expect(api.batch.run(b => [b.cards.getCard({ id: 'c' })])).rejects.toThrow('missing response');
});

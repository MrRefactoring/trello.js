# Search and collections

Use a string, an object, or a fluent builder for Trello search.

```ts
import { searchQuery } from 'trello.js/search';

const query = searchQuery().board('Development').is('open').not({ has: 'attachments' });
const cards = client.search.searchCards({ query, cardFields: ['name'], cardsLimit: 25 });
const firstPage = await cards;
for await (const card of cards) {
  console.log(card.name);
}
```

The builder emits Trello syntax. Use `String(query)` to inspect it. The equivalent object is `{ board: 'Development', is: 'open', not: { has: 'attachments' } }`. Use `raw()` for trusted expressions. The [Trello search guide](https://support.atlassian.com/trello/docs/searching-for-cards-all-boards/) lists the operators.

Use `search()` for mixed results. Use `searchCards()`, `searchBoards()`, or `searchOrganizations()` to return an array. The existing `searchMembers()` endpoint accepts a name string. Only card search has a page parameter. Trello limits the card page number to 100.

## Iteration

`await` returns the first response. A loop over the same request reuses this response and loads the next page on demand. Use `limit` for the page size and `break` to stop. Single-response collections expose only the items returned by Trello. A repeated page raises an error. Pass `{ signal }` as the second argument to cancel the operation.
```ts
const cards = client.boards.getBoardCards({ id: boardId, limit: 50 });
for await (const card of cards) {
  if (card.id === target) break;
}
```

## Batch

```ts
const results = await client.batch.runSettled(b => [
  b.cards.getCard({ id: cardId, fields: ['name'], members: true, memberFields: ['fullName'] }),
  b.boards.getBoard({ id: boardId, fields: ['url'] }),
]);
if (results[0].status === 'fulfilled') console.log(results[0].value.members);
```

Batch accepts GET requests only. Each operation reads one page. Groups of up to ten requests run in sequence. Use `run()` to reject on failure. Use `runSettled()` to inspect individual errors. Pass `{ signal }` to cancel the entire batch. Literal field selectors narrow the result type. Dynamic arrays keep the original model.

## Migration from 2.3.1

Use `idMember` in `addCardMember` and `idLabel` in `addCardLabel`. Legacy `value` still works. Do not send both names. Use `moveCard`, `archiveCard`, or `restoreCard` for common updates.

Methods marked `@experimental` can change in a minor release if Trello changes its undocumented API. These include `updateCardAttachment`, `getBoardPluginData`, and `getMemberPluginData`.

Replace async array mocks with a synchronous function that returns a collection.

```ts
import { paginatedResponse } from 'trello.js/tests';

const getBoardCards = () => paginatedResponse([[{ id: 'first' }], [{ id: 'second' }]]);
```

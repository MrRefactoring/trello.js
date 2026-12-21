# Поиск и коллекции

Для поиска в Trello передайте строку, объект или конструктор запроса.

```ts
import { searchQuery } from 'trello.js/search';

const query = searchQuery().board('Development').is('open').not({ has: 'attachments' });
const cards = client.search.searchCards({ query, cardFields: ['name'], cardsLimit: 25 });
const firstPage = await cards;
for await (const card of cards) {
  console.log(card.name);
}
```

Для просмотра строки запроса используйте `String(query)`. Эквивалентный объект — `{ board: 'Development', is: 'open', not: { has: 'attachments' } }`. Используйте `raw()` только для доверенных выражений. См. [операторы Trello](https://support.atlassian.com/trello/docs/searching-for-cards-all-boards/).

Для смешанных результатов используйте `search()`. Методы `searchCards()`, `searchBoards()` и `searchOrganizations()` возвращают массивы. Метод `searchMembers()` принимает строку с именем. Параметр страницы есть только у поиска карточек. Максимальный номер страницы — 100.

## Итерация

`await` возвращает первый ответ. Цикл по тому же запросу использует этот ответ повторно и загружает следующие страницы по мере необходимости. Размер страницы задаёт `limit`. Для остановки используйте `break`. Если пагинация недоступна, цикл обходит только полученные элементы. При повторе страницы возникает ошибка. Для отмены передайте вторым аргументом `{ signal }`.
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

Batch принимает только GET. Каждый метод получает одну страницу. Запросы отправляются последовательно группами до десяти. При ошибке `run()` отклоняет весь вызов. Для отдельных результатов используйте `runSettled()`. Передайте `{ signal }` для отмены всей операции. Литеральные селекторы сужают тип ответа. Динамические массивы сохраняют исходный тип.

## Переход с 2.3.1

Используйте `idMember` в `addCardMember` и `idLabel` в `addCardLabel`. Старое имя `value` поддерживается. Не передавайте оба имени одновременно. Для перемещения, архивации и восстановления карточек доступны `moveCard`, `archiveCard` и `restoreCard`.

Методы с пометкой `@experimental` могут измениться в минорном релизе при изменении недокументированного API Trello. Сейчас это `updateCardAttachment`, `getBoardPluginData` и `getMemberPluginData`.

В моках замените асинхронную функцию, возвращающую массив, синхронной функцией, которая возвращает коллекцию.

```ts
import { paginatedResponse } from 'trello.js/tests';

const getBoardCards = () => paginatedResponse([[{ id: 'first' }], [{ id: 'second' }]]);
```

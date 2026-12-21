export type Collection<T, Page = T[]> = Promise<Page> & AsyncIterable<T>;

export function collection<T, Page = T[]>(
  first: Promise<Page>,
  next?: (page: Page, index: number, offset: number) => Promise<Page> | undefined,
  items: (page: Page) => readonly T[] = page => page as T[],
  signal?: AbortSignal,
): Collection<T, Page> {
  return Object.assign(
    first.then(page => page),
    {
      async *[Symbol.asyncIterator]() {
        let pending: Promise<Page> | undefined = first;
        let index = 0;
        let offset = 0;
        const seen = new Set<unknown>();
        while (pending) {
          const page: Page = await pending;
          const values = items(page);

          if (!values.length) return;

          const last = values.at(-1) as { id?: string } | undefined;

          if (next && last?.id) {
            if (seen.has(last.id)) throw new Error('Trello repeated a page');

            seen.add(last.id);
          }

          for (const value of values) {
            signal?.throwIfAborted();
            yield value;
          }

          signal?.throwIfAborted();
          offset += values.length;
          pending = next?.(page, ++index, offset);
        }
      },
    },
  );
}

export function byId<T>(load: (before?: string) => Promise<T[]>, signal?: AbortSignal) {
  return collection<T>(
    load(),
    page => {
      const id = (page.at(-1) as { id?: string }).id;

      if (!id) throw new Error('Missing Trello pagination ID');

      return load(id);
    },
    undefined,
    signal,
  );
}

export function indexed<T>(
  first: Promise<T[]>,
  start: number,
  load: (index: number) => Promise<T[]>,
  signal?: AbortSignal,
) {
  return collection<T>(first, (_, __, offset) => load(start + offset), undefined, signal);
}

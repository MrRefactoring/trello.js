import { collection, type Collection } from '../core/collection';

export function paginatedResponse<T>(pages: readonly T[][]): Collection<T>;

export function paginatedResponse<P, T>(pages: readonly P[], items: (page: P) => readonly T[]): Collection<T, P>;

export function paginatedResponse<P, T>(pages: readonly P[], items?: (page: P) => readonly T[]) {
  if (!pages.length) throw new RangeError('Provide at least one page');

  return collection<T, P>(
    Promise.resolve(pages[0]),
    (_, index) => (index < pages.length ? Promise.resolve(pages[index]) : undefined),
    items,
  );
}

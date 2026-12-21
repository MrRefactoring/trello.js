import { z } from 'zod';

type Range = 'day' | 'week' | 'month' | number;
export interface SearchTerms {
  text?: string;
  member?: string;
  board?: string;
  list?: string;
  label?: string;
  is?: 'open' | 'archived' | 'starred' | 'closed';
  has?: 'attachments' | 'description' | 'cover' | 'members' | 'stickers';
  created?: Range;
  edited?: Range;
  due?: Range | 'overdue' | 'complete' | 'incomplete';
  name?: string;
  description?: string;
  checklist?: string;
  comment?: string;
  sort?: 'created' | 'edited' | 'due' | '-created' | '-edited' | '-due';
  raw?: string;
}

export interface SearchObject extends SearchTerms {
  not?: SearchTerms;
}
function render(terms: SearchTerms, prefix = ''): string {
  return Object.entries(terms)
    .filter(([, v]) => v !== undefined)
    .map(([key, v]) => {
      if (key === 'raw') return prefix + v;

      const value = String(v);
      const literal =
        /[\s":\\]/.test(value) || (/^[-@#]/.test(value) && key === 'text') ? JSON.stringify(value) : value;

      return prefix + (key === 'text' ? '' : key + ':') + literal;
    })
    .join(' ');
}
export class SearchBuilder {
  private readonly terms: string[] = [];
  private add(term: SearchTerms) {
    this.terms.push(render(term));

    return this;
  }

  text(value: NonNullable<SearchTerms['text']>) {
    return this.add({ text: value });
  }

  member(value: NonNullable<SearchTerms['member']>) {
    return this.add({ member: value });
  }

  board(value: NonNullable<SearchTerms['board']>) {
    return this.add({ board: value });
  }

  list(value: NonNullable<SearchTerms['list']>) {
    return this.add({ list: value });
  }

  label(value: NonNullable<SearchTerms['label']>) {
    return this.add({ label: value });
  }

  is(value: NonNullable<SearchTerms['is']>) {
    return this.add({ is: value });
  }

  has(value: NonNullable<SearchTerms['has']>) {
    return this.add({ has: value });
  }

  created(value: NonNullable<SearchTerms['created']>) {
    return this.add({ created: value });
  }

  edited(value: NonNullable<SearchTerms['edited']>) {
    return this.add({ edited: value });
  }

  due(value: NonNullable<SearchTerms['due']>) {
    return this.add({ due: value });
  }

  name(value: NonNullable<SearchTerms['name']>) {
    return this.add({ name: value });
  }

  description(value: NonNullable<SearchTerms['description']>) {
    return this.add({ description: value });
  }

  checklist(value: NonNullable<SearchTerms['checklist']>) {
    return this.add({ checklist: value });
  }

  comment(value: NonNullable<SearchTerms['comment']>) {
    return this.add({ comment: value });
  }

  sort(value: NonNullable<SearchTerms['sort']>) {
    return this.add({ sort: value });
  }

  raw(value: NonNullable<SearchTerms['raw']>) {
    return this.add({ raw: value });
  }

  not(terms: SearchTerms) {
    this.terms.push(render(terms, '-'));

    return this;
  }

  toString() {
    return this.terms.join(' ');
  }
}

export function searchQuery() {
  return new SearchBuilder();
}

export type SearchQuery = string | SearchObject | SearchBuilder;

export function serializeQuery(query: SearchQuery) {
  if (typeof query === 'string' || query instanceof SearchBuilder) return String(query);

  const { not, ...terms } = query;

  return [render(terms), not && render(not, '-')].filter(Boolean).join(' ');
}

export const SearchQuerySchema = z
  .union([
    z.string(),
    z.instanceof(SearchBuilder),
    z.custom<SearchObject>(v => !!v && typeof v === 'object' && !Array.isArray(v)),
  ])
  .refine(q => {
    const length = serializeQuery(q).length;

    return length > 0 && length <= 16384;
  });

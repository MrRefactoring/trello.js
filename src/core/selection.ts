type Split<S extends string> = S extends `${infer H},${infer R}` ? H | Split<R> : S;
type Keys<F> = F extends readonly (infer V)[] ? V : F extends string ? Split<F> : never;
type PickFields<T, F, Extra extends PropertyKey> = [F] extends [never]
  ? T
  : Exclude<Keys<F>, keyof T> extends never
    ? Pick<T, Extract<keyof T, Keys<F> | 'id' | Extra>>
    : T;
type Selector<K> = K extends 'membersVoted'
  ? 'memberVotedFields'
  : K extends 'boardsInvited' | 'organizationsInvited'
    ? `${K}Fields`
    : K extends `${infer Name}s`
      ? `${Name}Fields`
      : K extends string
        ? `${K}Fields`
        : never;
type Nested<T, F> = T extends readonly (infer V)[]
  ? PickFields<V, F, never>[]
  : T extends object
    ? PickFields<T, F, never>
    : T;

type Project<T, P> = { [K in keyof T]: P extends Record<Selector<K>, infer S> ? Nested<T[K], S> : T[K] };
export type Selected<T, P, F = P extends { fields: infer V } ? V : never> = T extends unknown
  ? Project<PickFields<T, F, keyof P>, P>
  : never;

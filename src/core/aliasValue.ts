export function aliasValue<K extends string>(parameters: { value?: unknown } & Partial<Record<K, unknown>>, key: K) {
  const preferred = parameters[key];

  if (preferred !== undefined && parameters.value !== undefined) throw new TypeError('Use either ' + key + ' or value');

  return preferred ?? parameters.value;
}

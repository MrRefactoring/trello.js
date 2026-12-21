import { buildUrl, type Client, type RequestOptions, type SendRequestOptions } from '#/core';
import { bindReads } from './batchReads';

export type BatchClient = ReturnType<typeof bindReads>;
type Results<T extends readonly Promise<unknown>[]> = { -readonly [K in keyof T]: Awaited<T[K]> };
type Settled<T extends readonly Promise<unknown>[]> = { -readonly [K in keyof T]: PromiseSettledResult<Awaited<T[K]>> };
interface Captured {
  url: string;
  complete: (result?: Record<string, unknown>) => void;
  reject: (error: unknown) => void;
}

export function createBatchRunner(client: Client) {
  async function execute<T extends readonly Promise<unknown>[]>(
    builder: (b: BatchClient) => T,
    options: RequestOptions = {},
    settled = false,
  ) {
    const { signal } = options;
    signal?.throwIfAborted();
    const requests: Captured[] = [];
    const batchClient = bindReads({
      sendRequest<R>(config: SendRequestOptions<R>) {
        if (config.method !== 'GET') throw new TypeError('Batch supports GET requests only');

        return new Promise<R>((resolve, reject) => {
          requests.push({
            url: buildUrl(config.url, config.searchParams),
            reject,
            complete(item) {
              const [status, data] = Object.entries(item ?? {}).at(0) ?? [];

              if (!status || !(Number(status) >= 200 && Number(status) < 300)) {
                reject(new Error('Batch request failed: ' + (status ?? 'missing response')));

                return;
              }

              try {
                resolve(config.schema && !client.skipParsing ? config.schema.parse(data) : (data as R));
              } catch (error) {
                reject(error);
              }
            },
          });
        });
      },
    });
    const output = builder(batchClient);
    const results = Promise.allSettled(output);

    for (let i = 0; i < requests.length; i += 10) {
      signal?.throwIfAborted();
      const chunk = requests.slice(i, i + 10);
      let rows: Record<string, unknown>[];
      try {
        rows = await client.sendRequest<Record<string, unknown>[]>({
          method: 'GET',
          url: '/batch',
          searchParams: { urls: chunk.map(r => r.url).join(',') },
          signal,
        });
        signal?.throwIfAborted();
      } catch (error) {
        if (signal?.aborted || !settled) throw error;

        chunk.forEach(r => r.reject(error));
        continue;
      }
      chunk.forEach((request, index) => request.complete(rows[index]));
    }

    const values = await results;

    if (settled) return values;

    return values.map(value => {
      if (value.status === 'rejected') throw value.reason;

      return value.value;
    });
  }

  return {
    run<const T extends readonly Promise<unknown>[]>(builder: (b: BatchClient) => T, options?: RequestOptions) {
      return execute(builder, options) as Promise<Results<T>>;
    },
    runSettled<const T extends readonly Promise<unknown>[]>(builder: (b: BatchClient) => T, options?: RequestOptions) {
      return execute(builder, options, true) as Promise<Settled<T>>;
    },
  };
}

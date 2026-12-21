import type { SendRequestOptions } from './sendRequestOptions';

export interface Client {
  readonly skipParsing?: boolean;
  sendRequest<T>(options: SendRequestOptions<T>): Promise<T>;
}

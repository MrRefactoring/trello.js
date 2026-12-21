import { config } from 'dotenv';
import { resolve } from 'node:path';
import { createTrelloClient } from '../../../src/createTrelloClient';
import type { TrelloClient } from '../../../src/createTrelloClient';
import { requireLiveEnv } from './env';

config({ path: resolve(process.cwd(), '.env'), override: false });

let _client: TrelloClient | null = null;
let _rawClient: TrelloClient | null = null;
let _env: ReturnType<typeof requireLiveEnv> | null = null;

function getEnv() {
  if (!_env) _env = requireLiveEnv();
  return _env;
}

export function getLiveClient(): TrelloClient {
  if (!_client) {
    const { apiKey, apiToken } = getEnv();
    _client = createTrelloClient({ apiKey, apiToken });
  }

  return _client;
}

export function getRawLiveClient(): TrelloClient {
  if (!_rawClient) {
    const { apiKey, apiToken } = getEnv();
    _rawClient = createTrelloClient({ apiKey, apiToken, skipParsing: true });
  }

  return _rawClient;
}

export function getMember2Id(): string {
  return getEnv().member2Id;
}

export function getMember2Email(): string {
  return getEnv().member2Email;
}

export function hasSecondTestMember(): boolean {
  return process.env.TRELLO_TEST_INVITATIONS === 'true' && Boolean(getMember2Id() && getMember2Email());
}

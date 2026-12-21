import type { Collection } from '#/core/collection';
import type { Selected } from '#/core/selection';
import { collection } from '#/core/collection';
import { TokenSchema, type Token } from '#/models/token';
import { MemberSchema, type Member } from '#/models/member';
import { WebhookSchema, type Webhook } from '#/models/webhook';
import type { GetToken } from '#/parameters/getToken';
import type { GetTokenMember } from '#/parameters/getTokenMember';
import type { GetTokenWebhooks } from '#/parameters/getTokenWebhooks';
import type { CreateTokenWebhook } from '#/parameters/createTokenWebhook';
import type { GetTokenWebhook } from '#/parameters/getTokenWebhook';
import type { UpdateTokenWebhook } from '#/parameters/updateTokenWebhook';
import type { DeleteTokenWebhook } from '#/parameters/deleteTokenWebhook';
import type { DeleteToken } from '#/parameters/deleteToken';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';
import { z } from 'zod';

/** Retrieve information about a token. */
export function getToken<const P extends GetToken>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Token, P>> {
  const config: SendRequestOptions<Token> = {
    url: `/tokens/${parameters.token}`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
      webhooks: parameters.webhooks,
    },
    schema: TokenSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Token, P>>;
}

/** Retrieve information about a token's owner by token. */
export function getTokenMember<const P extends GetTokenMember>(
  client: Client,
  parameters: P,
  options?: RequestOptions,
): Promise<Selected<Member, P>> {
  const config: SendRequestOptions<Member> = {
    url: `/tokens/${parameters.token}/member`,
    method: 'GET',
    searchParams: {
      fields: parameters.fields,
    },
    schema: MemberSchema,
    signal: options?.signal,
  };

  return client.sendRequest(config) as Promise<Selected<Member, P>>;
}

/** Retrieve all webhooks created with a Token. */
export function getTokenWebhooks(
  client: Client,
  parameters: GetTokenWebhooks,
  options?: RequestOptions,
): Collection<Webhook> {
  const config: SendRequestOptions<Webhook[]> = {
    url: `/tokens/${parameters.token}/webhooks`,
    method: 'GET',
    schema: z.array(WebhookSchema),
    signal: options?.signal,
  };

  return collection<Webhook>(client.sendRequest(config) as Promise<Webhook[]>, undefined, undefined, options?.signal);
}

/** Create a new webhook for a Token. */
export async function createTokenWebhook(
  client: Client,
  parameters: CreateTokenWebhook,
  options?: RequestOptions,
): Promise<Webhook> {
  const config: SendRequestOptions<Webhook> = {
    url: `/tokens/${parameters.token}/webhooks`,
    method: 'POST',
    searchParams: {
      description: parameters.description,
      callbackURL: parameters.callbackURL,
      idModel: parameters.idModel,
    },
    schema: WebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Retrieve a webhook created with a Token. */
export async function getTokenWebhook(
  client: Client,
  parameters: GetTokenWebhook,
  options?: RequestOptions,
): Promise<Webhook> {
  const config: SendRequestOptions<Webhook> = {
    url: `/tokens/${parameters.token}/webhooks/${parameters.idWebhook}`,
    method: 'GET',
    schema: WebhookSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Update a Webhook created by Token */
export async function updateTokenWebhook(
  client: Client,
  parameters: UpdateTokenWebhook,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/tokens/${parameters.token}/webhooks/${parameters.idWebhook}`,
    method: 'PUT',
    searchParams: {
      description: parameters.description,
      callbackURL: parameters.callbackURL,
      idModel: parameters.idModel,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a webhook created with given token. */
export async function deleteTokenWebhook(
  client: Client,
  parameters: DeleteTokenWebhook,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/tokens/${parameters.token}/webhooks/${parameters.idWebhook}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Delete a token. */
export async function deleteToken(client: Client, parameters: DeleteToken, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/tokens/${parameters.token}/`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

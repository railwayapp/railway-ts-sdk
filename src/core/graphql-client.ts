import type { TypedDocumentNode } from "@graphql-typed-document-node/core";
import { Kind, print, type DocumentNode } from "graphql";

import type { NormalizedRailwayClientConfig } from "./config.js";
import {
  parseRetryAfter,
  RailwayGraphQLError,
  RailwayRateLimitError,
  type RailwayGraphQLErrorItem,
} from "./errors.js";
import { USER_AGENT } from "./version.js";

interface GraphQLResponse<TResult> {
  data?: TResult;
  errors?: RailwayGraphQLErrorItem[];
}

export async function requestGraphQL<TResult, TVariables>(
  config: NormalizedRailwayClientConfig,
  document: TypedDocumentNode<TResult, TVariables>,
  variables: TVariables,
  signal?: AbortSignal,
): Promise<TResult> {
  return (await sendGraphQL(config, document, variables, signal, false)).data;
}

/**
 * Like requestGraphQL, but an error with a path fails only the top-level field
 * it names: it comes back in `fieldErrors` under that field's alias instead of
 * throwing.
 */
export async function requestGraphQLFields<TResult, TVariables>(
  config: NormalizedRailwayClientConfig,
  document: TypedDocumentNode<TResult, TVariables>,
  variables: TVariables,
): Promise<{ data: TResult; fieldErrors: Map<string, RailwayGraphQLError> }> {
  return sendGraphQL(config, document, variables, undefined, true);
}

async function sendGraphQL<TResult, TVariables>(
  config: NormalizedRailwayClientConfig,
  document: TypedDocumentNode<TResult, TVariables>,
  variables: TVariables,
  signal: AbortSignal | undefined,
  byField: boolean,
): Promise<{ data: TResult; fieldErrors: Map<string, RailwayGraphQLError> }> {
  signal?.throwIfAborted();
  const operation = operationName(document as DocumentNode);
  const start = Date.now();
  config.log(`→ ${operation} POST ${config.endpoint}`);

  const response = await config.fetch(config.endpoint, {
    ...(signal ? { signal } : {}),
    method: "POST",
    headers: {
      Accept: "application/json",
      ...authHeader(config),
      "Content-Type": "application/json",
      "User-Agent": USER_AGENT,
    },
    body: JSON.stringify({
      query: print(document as DocumentNode),
      variables,
    }),
  });

  const body = await parseGraphQLResponse<TResult>(response);
  signal?.throwIfAborted();
  const errors = body?.errors ?? [];
  const elapsed = Date.now() - start;

  if (response.status === 429) {
    config.log(`← ${operation} rate-limited in ${elapsed}ms`);
    throw new RailwayRateLimitError({
      message: `Railway rate-limited the ${operation} request`,
      retryAfterMs: parseRetryAfter(response.headers.get("retry-after")),
    });
  }

  const fieldErrors = new Map<string, RailwayGraphQLError>();
  if (byField && response.ok && body?.data) {
    for (const error of errors) {
      const field = error.path?.[0];
      if (typeof field !== "string") continue;
      fieldErrors.set(
        field,
        new RailwayGraphQLError({
          message: error.message,
          status: response.status,
          errors: [error],
          responseBody: body,
        }),
      );
    }
  }
  const unscoped = errors.filter(e => !fieldErrors.has(String(e.path?.[0])));

  if (!response.ok || unscoped.length > 0) {
    config.log(
      `← ${operation} failed http=${response.status} errors=${unscoped.length} in ${elapsed}ms`,
    );
    throw new RailwayGraphQLError({
      message:
        unscoped[0]?.message ??
        `Railway GraphQL request failed with HTTP ${response.status}.`,
      status: response.status,
      errors,
      responseBody: body,
    });
  }

  if (!body?.data) {
    config.log(`← ${operation} returned no data`);
    throw new RailwayGraphQLError({
      message: "Railway GraphQL response did not include data.",
      status: response.status,
      responseBody: body,
    });
  }

  config.log(`← ${operation} ok in ${elapsed}ms`);
  return { data: body.data, fieldErrors };
}

function operationName(document: DocumentNode): string {
  for (const definition of document.definitions) {
    if (definition.kind === Kind.OPERATION_DEFINITION) {
      return definition.name?.value ?? "anonymous";
    }
  }
  return "operation";
}

export function authHeader(config: NormalizedRailwayClientConfig): Record<string, string> {
  if (config.authType === "project-token") return { "project-access-token": config.token };
  return { Authorization: `Bearer ${config.token}` };
}

async function parseGraphQLResponse<TResult>(
  response: Response,
): Promise<GraphQLResponse<TResult> | undefined> {
  try {
    return (await response.json()) as GraphQLResponse<TResult>;
  } catch {
    return undefined;
  }
}

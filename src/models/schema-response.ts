import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  databaseShortInfoResponseSchema,
  type DatabaseShortInfoResponse,
} from "./database-short-info-response.js";
import { schemaShortInfoResponseSchema, type SchemaShortInfoResponse } from "./schema-short-info-response.js";
import { serverShortInfoResponseSchema, type ServerShortInfoResponse } from "./server-short-info-response.js";

export type SchemaResponse = {
  /** The number of lines of code in a schema in a Fleet Advisor collector inventory. */
  codeLineCount?: number;
  /** The size level of the code in a schema in a Fleet Advisor collector inventory. */
  codeSize?: number;
  /** The complexity level of the code in a schema in a Fleet Advisor collector inventory. */
  complexity?: string;
  server?: ServerShortInfoResponse;
  databaseInstance?: DatabaseShortInfoResponse;
  /** The ID of a schema in a Fleet Advisor collector inventory. */
  schemaId?: string;
  /** The name of a schema in a Fleet Advisor collector inventory. */
  schemaName?: string;
  originalSchema?: SchemaShortInfoResponse;
  /**
   * The similarity value for a schema in a Fleet Advisor collector inventory. A higher similarity
   * value indicates that a schema is likely to be a duplicate.
   */
  similarity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaResponseSchema: Schema<SchemaResponse> = s.object<SchemaResponse>(
  {
    codeLineCount: s.optional(s.int()),
    codeSize: s.optional(s.int()),
    complexity: s.optional(s.string()),
    server: s.optional(s.lazy(() => serverShortInfoResponseSchema)),
    databaseInstance: s.optional(s.lazy(() => databaseShortInfoResponseSchema)),
    schemaId: s.optional(s.string()),
    schemaName: s.optional(s.string()),
    originalSchema: s.optional(s.lazy(() => schemaShortInfoResponseSchema)),
    similarity: s.optional(s.float64()),
    _keysMap: {
      codeLineCount: "CodeLineCount",
      codeSize: "CodeSize",
      complexity: "Complexity",
      server: "Server",
      databaseInstance: "DatabaseInstance",
      schemaId: "SchemaId",
      schemaName: "SchemaName",
      originalSchema: "OriginalSchema",
      similarity: "Similarity",
    },
  },
  { additionalProperties: s.json() },
);

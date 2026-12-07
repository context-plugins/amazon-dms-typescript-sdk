import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchemaShortInfoResponse = {
  /** The ID of a schema in a Fleet Advisor collector inventory. */
  schemaId?: string;
  /** The name of a schema in a Fleet Advisor collector inventory. */
  schemaName?: string;
  /** The ID of a database in a Fleet Advisor collector inventory. */
  databaseId?: string;
  /** The name of a database in a Fleet Advisor collector inventory. */
  databaseName?: string;
  /** The IP address of a database in a Fleet Advisor collector inventory. */
  databaseIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaShortInfoResponseSchema: Schema<SchemaShortInfoResponse> =
  s.object<SchemaShortInfoResponse>(
    {
      schemaId: s.optional(s.string()),
      schemaName: s.optional(s.string()),
      databaseId: s.optional(s.string()),
      databaseName: s.optional(s.string()),
      databaseIpAddress: s.optional(s.string()),
      _keysMap: {
        schemaId: "SchemaId",
        schemaName: "SchemaName",
        databaseId: "DatabaseId",
        databaseName: "DatabaseName",
        databaseIpAddress: "DatabaseIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );

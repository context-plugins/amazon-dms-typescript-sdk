import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatabaseShortInfoResponse = {
  /** The ID of a database in a Fleet Advisor collector inventory. */
  databaseId?: string;
  /** The name of a database in a Fleet Advisor collector inventory. */
  databaseName?: string;
  /** The IP address of a database in a Fleet Advisor collector inventory. */
  databaseIpAddress?: string;
  /**
   * The database engine of a database in a Fleet Advisor collector inventory, for example
   * PostgreSQL.
   */
  databaseEngine?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseShortInfoResponseSchema: Schema<DatabaseShortInfoResponse> =
  s.object<DatabaseShortInfoResponse>(
    {
      databaseId: s.optional(s.string()),
      databaseName: s.optional(s.string()),
      databaseIpAddress: s.optional(s.string()),
      databaseEngine: s.optional(s.string()),
      _keysMap: {
        databaseId: "DatabaseId",
        databaseName: "DatabaseName",
        databaseIpAddress: "DatabaseIpAddress",
        databaseEngine: "DatabaseEngine",
      },
    },
    { additionalProperties: s.json() },
  );

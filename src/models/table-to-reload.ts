import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TableToReload = {
  /** The schema name of the table to be reloaded. */
  schemaName: string;
  /** The table name of the table to be reloaded. */
  tableName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableToReloadSchema: Schema<TableToReload> = s.object<TableToReload>(
  {
    schemaName: s.string(),
    tableName: s.string(),
    _keysMap: {
      schemaName: "SchemaName",
      tableName: "TableName",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDataMigrationMessage = {
  /** The identifier (name or ARN) of the data migration to delete. */
  dataMigrationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataMigrationMessageSchema: Schema<DeleteDataMigrationMessage> =
  s.object<DeleteDataMigrationMessage>(
    {
      dataMigrationIdentifier: s.string(),
      _keysMap: {
        dataMigrationIdentifier: "DataMigrationIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

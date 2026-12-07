import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopDataMigrationMessage = {
  /** The identifier (name or ARN) of the data migration to stop. */
  dataMigrationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopDataMigrationMessageSchema: Schema<StopDataMigrationMessage> =
  s.object<StopDataMigrationMessage>(
    {
      dataMigrationIdentifier: s.string(),
      _keysMap: {
        dataMigrationIdentifier: "DataMigrationIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

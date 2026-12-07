import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { startTypeSchema, type StartType } from "./start-type.js";

export type StartDataMigrationMessage = {
  /** The identifier (name or ARN) of the data migration to start. */
  dataMigrationIdentifier: string;
  /**
   * Specifies the start type for the data migration. Valid values include start-replication,
   * reload-target, and resume-processing.
   */
  startType: StartType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDataMigrationMessageSchema: Schema<StartDataMigrationMessage> =
  s.object<StartDataMigrationMessage>(
    {
      dataMigrationIdentifier: s.string(),
      startType: startTypeSchema,
      _keysMap: {
        dataMigrationIdentifier: "DataMigrationIdentifier",
        startType: "StartType",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataMigrationSchema, type DataMigration } from "./data-migration.js";

export type StartDataMigrationResponse = {
  dataMigration?: DataMigration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDataMigrationResponseSchema: Schema<StartDataMigrationResponse> =
  s.object<StartDataMigrationResponse>(
    {
      dataMigration: s.optional(s.lazy(() => dataMigrationSchema)),
      _keysMap: {
        dataMigration: "DataMigration",
      },
    },
    { additionalProperties: s.json() },
  );

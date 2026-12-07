import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataMigrationSchema, type DataMigration } from "./data-migration.js";

export type CreateDataMigrationResponse = {
  dataMigration?: DataMigration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataMigrationResponseSchema: Schema<CreateDataMigrationResponse> =
  s.object<CreateDataMigrationResponse>(
    {
      dataMigration: s.optional(s.lazy(() => dataMigrationSchema)),
      _keysMap: {
        dataMigration: "DataMigration",
      },
    },
    { additionalProperties: s.json() },
  );

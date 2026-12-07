import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMigrationProjectMessage = {
  /** The name or Amazon Resource Name (ARN) of the migration project to delete. */
  migrationProjectIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMigrationProjectMessageSchema: Schema<DeleteMigrationProjectMessage> =
  s.object<DeleteMigrationProjectMessage>(
    {
      migrationProjectIdentifier: s.string(),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

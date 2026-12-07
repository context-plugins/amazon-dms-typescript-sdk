import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartExtensionPackAssociationMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startExtensionPackAssociationMessageSchema: Schema<StartExtensionPackAssociationMessage> =
  s.object<StartExtensionPackAssociationMessage>(
    {
      migrationProjectIdentifier: s.string(),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

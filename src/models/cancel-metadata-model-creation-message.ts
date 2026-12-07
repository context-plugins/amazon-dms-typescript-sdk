import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelMetadataModelCreationMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * The identifier for the metadata model creation operation to cancel. This operation was
   * initiated by StartMetadataModelCreation.
   */
  requestIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelMetadataModelCreationMessageSchema: Schema<CancelMetadataModelCreationMessage> =
  s.object<CancelMetadataModelCreationMessage>(
    {
      migrationProjectIdentifier: s.string(),
      requestIdentifier: s.string(),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        requestIdentifier: "RequestIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

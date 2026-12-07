import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelMetadataModelConversionMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * The identifier for the metadata model conversion operation to cancel. This operation was
   * initiated by StartMetadataModelConversion.
   */
  requestIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelMetadataModelConversionMessageSchema: Schema<CancelMetadataModelConversionMessage> =
  s.object<CancelMetadataModelConversionMessage>(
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

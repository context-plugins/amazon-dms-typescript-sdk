import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyConversionConfigurationMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that contains the schema conversion settings to update. For the format and
   * available settings, see Specifying schema conversion settings for migration projects. Usage:
   * Include only the sections and keys to change. The operation merges supplied values with the
   * existing configuration.
   */
  conversionConfiguration: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyConversionConfigurationMessageSchema: Schema<ModifyConversionConfigurationMessage> =
  s.object<ModifyConversionConfigurationMessage>(
    {
      migrationProjectIdentifier: s.string(),
      conversionConfiguration: s.string(),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        conversionConfiguration: "ConversionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

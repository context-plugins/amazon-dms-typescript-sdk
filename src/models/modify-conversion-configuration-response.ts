import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyConversionConfigurationResponse = {
  /** The name or Amazon Resource Name (ARN) of the modified configuration. */
  migrationProjectIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyConversionConfigurationResponseSchema: Schema<ModifyConversionConfigurationResponse> =
  s.object<ModifyConversionConfigurationResponse>(
    {
      migrationProjectIdentifier: s.optional(s.string()),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

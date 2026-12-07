import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConversionConfigurationResponse = {
  /** The name or Amazon Resource Name (ARN) for the schema conversion project. */
  migrationProjectIdentifier?: string;
  /**
   * A JSON string that contains the schema conversion settings for the migration project. For the
   * format and available settings, see Specifying schema conversion settings for migration
   * projects.
   */
  conversionConfiguration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConversionConfigurationResponseSchema: Schema<DescribeConversionConfigurationResponse> =
  s.object<DescribeConversionConfigurationResponse>(
    {
      migrationProjectIdentifier: s.optional(s.string()),
      conversionConfiguration: s.optional(s.string()),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        conversionConfiguration: "ConversionConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

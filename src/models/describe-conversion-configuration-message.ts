import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConversionConfigurationMessage = {
  /** The name or Amazon Resource Name (ARN) for the schema conversion project to describe. */
  migrationProjectIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConversionConfigurationMessageSchema: Schema<DescribeConversionConfigurationMessage> =
  s.object<DescribeConversionConfigurationMessage>(
    {
      migrationProjectIdentifier: s.string(),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

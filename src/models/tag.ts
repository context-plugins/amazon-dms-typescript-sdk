import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * A key is the required name of the tag. The string value can be 1-128 Unicode characters in
   * length and can't be prefixed with "aws:" or "dms:". The string can only contain only the set of
   * Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions:
   * "^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$").
   */
  key?: string;
  /**
   * A value is the optional value of the tag. The string value can be 1-256 Unicode characters in
   * length and can't be prefixed with "aws:" or "dms:". The string can only contain only the set of
   * Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regular expressions:
   * "^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$").
   */
  value?: string;
  /**
   * The Amazon Resource Name (ARN) string that uniquely identifies the resource for which the tag
   * is created.
   */
  resourceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
      resourceArn: "ResourceArn",
    },
  },
  { additionalProperties: s.json() },
);

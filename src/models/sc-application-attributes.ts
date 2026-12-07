import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScApplicationAttributes = {
  /**
   * The path for the Amazon S3 bucket that the application uses for exporting assessment reports.
   */
  s3BucketPath?: string;
  /** The ARN for the role the application uses to access its Amazon S3 bucket. */
  s3BucketRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scApplicationAttributesSchema: Schema<ScApplicationAttributes> =
  s.object<ScApplicationAttributes>(
    {
      s3BucketPath: s.optional(s.string()),
      s3BucketRoleArn: s.optional(s.string()),
      _keysMap: {
        s3BucketPath: "S3BucketPath",
        s3BucketRoleArn: "S3BucketRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );

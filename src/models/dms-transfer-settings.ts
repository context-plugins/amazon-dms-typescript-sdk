import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DmsTransferSettings = {
  /**
   * The Amazon Resource Name (ARN) used by the service access IAM role. The role must allow the
   * iam:PassRole action.
   */
  serviceAccessRoleArn?: string;
  /** The name of the S3 bucket to use. */
  bucketName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dmsTransferSettingsSchema: Schema<DmsTransferSettings> = s.object<DmsTransferSettings>(
  {
    serviceAccessRoleArn: s.optional(s.string()),
    bucketName: s.optional(s.string()),
    _keysMap: {
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      bucketName: "BucketName",
    },
  },
  { additionalProperties: s.json() },
);

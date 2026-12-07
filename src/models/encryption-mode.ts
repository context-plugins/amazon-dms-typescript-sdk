import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of server-side encryption that you want to use for your data. This encryption type is
 * part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose
 * either SSE_S3 (the default) or SSE_KMS. For the ModifyEndpoint operation, you can change the
 * existing value of the EncryptionMode parameter from SSE_KMS to SSE_S3. But you can’t change the
 * existing value from SSE_S3 to SSE_KMS. To use SSE_S3, you need an Identity and Access Management
 * (IAM) role with permission to allow "arn:aws:s3:::dms-*" to use the following actions:
 * s3:CreateBucket s3:ListBucket s3:Del
 */
export const EncryptionMode = {
  SseS3: "sse-s3",
  SseKms: "sse-kms",
} as const;
export type EncryptionMode = (typeof EncryptionMode)[keyof typeof EncryptionMode] | (string & {});

export const encryptionModeSchema: EnumSchema<EncryptionMode> = s.enumOf<EncryptionMode>(EncryptionMode);

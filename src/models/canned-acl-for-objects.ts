import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A value that enables DMS to specify a predefined (canned) access control list for objects created
 * in an Amazon S3 bucket as .csv or .parquet files. For more information about Amazon S3 canned
 * ACLs, see Canned ACL in the Amazon S3 Developer Guide. The default value is NONE. Valid values
 * include NONE, PRIVATE, PUBLIC_READ, PUBLIC_READ_WRITE, AUTHENTICATED_READ, AWS_EXEC_READ,
 * BUCKET_OWNER_READ, and BUCKET_OWNER_FULL_CONTROL.
 */
export const CannedAclForObjects = {
  None: "none",
  Private: "private",
  PublicRead: "public-read",
  PublicReadWrite: "public-read-write",
  AuthenticatedRead: "authenticated-read",
  AwsExecRead: "aws-exec-read",
  BucketOwnerRead: "bucket-owner-read",
  BucketOwnerFullControl: "bucket-owner-full-control",
} as const;
export type CannedAclForObjects =
  | (typeof CannedAclForObjects)[keyof typeof CannedAclForObjects]
  | (string & {});

export const cannedAclForObjectsSchema: EnumSchema<CannedAclForObjects> =
  s.enumOf<CannedAclForObjects>(CannedAclForObjects);

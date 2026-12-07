import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NeptuneSettings = {
  /**
   * The Amazon Resource Name (ARN) of the service role that you created for the Neptune target
   * endpoint. The role must allow the iam:PassRole action. For more information, see Creating an
   * IAM Service Role for Accessing Amazon Neptune as a Target in the Database Migration Service
   * User Guide.
   */
  serviceAccessRoleArn?: string;
  /**
   * The name of the Amazon S3 bucket where DMS can temporarily store migrated graph data in .csv
   * files before bulk-loading it to the Neptune target database. DMS maps the SQL source data to
   * graph data before storing it in these .csv files.
   */
  s3BucketName: string;
  /**
   * A folder path where you want DMS to store migrated graph data in the S3 bucket specified by
   * S3BucketName
   */
  s3BucketFolder: string;
  /**
   * The number of milliseconds for DMS to wait to retry a bulk-load of migrated graph data to the
   * Neptune target database before raising an error. The default is 250.
   */
  errorRetryDuration?: number;
  /**
   * The maximum size in kilobytes of migrated graph data stored in a .csv file before DMS
   * bulk-loads the data to the Neptune target database. The default is 1,048,576 KB. If the bulk
   * load is successful, DMS clears the bucket, ready to store the next batch of migrated graph
   * data.
   */
  maxFileSize?: number;
  /**
   * The number of times for DMS to retry a bulk load of migrated graph data to the Neptune target
   * database before raising an error. The default is 5.
   */
  maxRetryCount?: number;
  /**
   * If you want Identity and Access Management (IAM) authorization enabled for this endpoint, set
   * this parameter to true. Then attach the appropriate IAM policy document to your service role
   * specified by ServiceAccessRoleArn. The default is false.
   */
  iamAuthEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const neptuneSettingsSchema: Schema<NeptuneSettings> = s.object<NeptuneSettings>(
  {
    serviceAccessRoleArn: s.optional(s.string()),
    s3BucketName: s.string(),
    s3BucketFolder: s.string(),
    errorRetryDuration: s.optional(s.int()),
    maxFileSize: s.optional(s.int()),
    maxRetryCount: s.optional(s.int()),
    iamAuthEnabled: s.optional(s.boolean()),
    _keysMap: {
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      s3BucketName: "S3BucketName",
      s3BucketFolder: "S3BucketFolder",
      errorRetryDuration: "ErrorRetryDuration",
      maxFileSize: "MaxFileSize",
      maxRetryCount: "MaxRetryCount",
      iamAuthEnabled: "IamAuthEnabled",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFleetAdvisorCollectorRequest = {
  /** The name of your Fleet Advisor collector (for example, sample-collector). */
  collectorName: string;
  /** A summary description of your Fleet Advisor collector. */
  description?: string;
  /** The IAM role that grants permissions to access the specified Amazon S3 bucket. */
  serviceAccessRoleArn: string;
  /** The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata. */
  s3BucketName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetAdvisorCollectorRequestSchema: Schema<CreateFleetAdvisorCollectorRequest> =
  s.object<CreateFleetAdvisorCollectorRequest>(
    {
      collectorName: s.string(),
      description: s.optional(s.string()),
      serviceAccessRoleArn: s.string(),
      s3BucketName: s.string(),
      _keysMap: {
        collectorName: "CollectorName",
        description: "Description",
        serviceAccessRoleArn: "ServiceAccessRoleArn",
        s3BucketName: "S3BucketName",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFleetAdvisorCollectorResponse = {
  /**
   * The unique ID of the new Fleet Advisor collector, for example:
   * 22fda70c-40d5-4acf-b233-a495bd8eb7f5
   */
  collectorReferencedId?: string;
  /** The name of the new Fleet Advisor collector. */
  collectorName?: string;
  /** A summary description of the Fleet Advisor collector. */
  description?: string;
  /** The IAM role that grants permissions to access the specified Amazon S3 bucket. */
  serviceAccessRoleArn?: string;
  /** The Amazon S3 bucket that the collector uses to store inventory metadata. */
  s3BucketName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetAdvisorCollectorResponseSchema: Schema<CreateFleetAdvisorCollectorResponse> =
  s.object<CreateFleetAdvisorCollectorResponse>(
    {
      collectorReferencedId: s.optional(s.string()),
      collectorName: s.optional(s.string()),
      description: s.optional(s.string()),
      serviceAccessRoleArn: s.optional(s.string()),
      s3BucketName: s.optional(s.string()),
      _keysMap: {
        collectorReferencedId: "CollectorReferencedId",
        collectorName: "CollectorName",
        description: "Description",
        serviceAccessRoleArn: "ServiceAccessRoleArn",
        s3BucketName: "S3BucketName",
      },
    },
    { additionalProperties: s.json() },
  );

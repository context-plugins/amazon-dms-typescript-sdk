import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynamoDbSettings = {
  /**
   * The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow
   * the iam:PassRole action.
   */
  serviceAccessRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDbSettingsSchema: Schema<DynamoDbSettings> = s.object<DynamoDbSettings>(
  {
    serviceAccessRoleArn: s.string(),
    _keysMap: {
      serviceAccessRoleArn: "ServiceAccessRoleArn",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataProviderDescriptor = {
  /**
   * The identifier of the Amazon Web Services Secrets Manager Secret used to store access
   * credentials for the data provider.
   */
  secretsManagerSecretId?: string;
  /** The ARN of the role used to access Amazon Web Services Secrets Manager. */
  secretsManagerAccessRoleArn?: string;
  /** The user-friendly name of the data provider. */
  dataProviderName?: string;
  /** The Amazon Resource Name (ARN) of the data provider. */
  dataProviderArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProviderDescriptorSchema: Schema<DataProviderDescriptor> = s.object<DataProviderDescriptor>(
  {
    secretsManagerSecretId: s.optional(s.string()),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    dataProviderName: s.optional(s.string()),
    dataProviderArn: s.optional(s.string()),
    _keysMap: {
      secretsManagerSecretId: "SecretsManagerSecretId",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      dataProviderName: "DataProviderName",
      dataProviderArn: "DataProviderArn",
    },
  },
  { additionalProperties: s.json() },
);

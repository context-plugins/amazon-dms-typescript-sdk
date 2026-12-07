import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataProviderDescriptorDefinition = {
  /** The name or Amazon Resource Name (ARN) of the data provider. */
  dataProviderIdentifier: string;
  /**
   * The identifier of the Amazon Web Services Secrets Manager Secret used to store access
   * credentials for the data provider.
   */
  secretsManagerSecretId?: string;
  /** The ARN of the role used to access Amazon Web Services Secrets Manager. */
  secretsManagerAccessRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProviderDescriptorDefinitionSchema: Schema<DataProviderDescriptorDefinition> =
  s.object<DataProviderDescriptorDefinition>(
    {
      dataProviderIdentifier: s.string(),
      secretsManagerSecretId: s.optional(s.string()),
      secretsManagerAccessRoleArn: s.optional(s.string()),
      _keysMap: {
        dataProviderIdentifier: "DataProviderIdentifier",
        secretsManagerSecretId: "SecretsManagerSecretId",
        secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );

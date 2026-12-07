import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SybaseSettings = {
  /** Database name for the endpoint. */
  databaseName?: string;
  /** Endpoint connection password. */
  password?: string;
  /** Endpoint TCP port. The default is 5000. */
  port?: number;
  /** Fully qualified domain name of the endpoint. */
  serverName?: string;
  /** Endpoint connection user name. */
  username?: string;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the SAP ASE endpoint. You can specify one of two
   * sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both. For more
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the SAP
   * SAE endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sybaseSettingsSchema: Schema<SybaseSettings> = s.object<SybaseSettings>(
  {
    databaseName: s.optional(s.string()),
    password: s.optional(s.string()),
    port: s.optional(s.int()),
    serverName: s.optional(s.string()),
    username: s.optional(s.string()),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    secretsManagerSecretId: s.optional(s.string()),
    _keysMap: {
      databaseName: "DatabaseName",
      password: "Password",
      port: "Port",
      serverName: "ServerName",
      username: "Username",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      secretsManagerSecretId: "SecretsManagerSecretId",
    },
  },
  { additionalProperties: s.json() },
);

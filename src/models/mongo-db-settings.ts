import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authMechanismSchema, type AuthMechanism } from "./auth-mechanism.js";
import { authTypeSchema, type AuthType } from "./auth-type.js";
import { nestingLevelSchema, type NestingLevel } from "./nesting-level.js";

export type MongoDbSettings = {
  /** The user name you use to access the MongoDB source endpoint. */
  username?: string;
  /** The password for the user account you use to access the MongoDB source endpoint. */
  password?: string;
  /**
   * The name of the server on the MongoDB source endpoint. For MongoDB Atlas, provide the server
   * name for any of the servers in the replication set.
   */
  serverName?: string;
  /** The port value for the MongoDB source endpoint. */
  port?: number;
  /** The database name on the MongoDB source endpoint. */
  databaseName?: string;
  /**
   * The authentication type you use to access the MongoDB source endpoint. When when set to "no",
   * user name and password parameters are not used and can be empty.
   */
  authType?: AuthType;
  /**
   * The authentication mechanism you use to access the MongoDB source endpoint. For the default
   * value, in MongoDB version 2.x, "default" is "mongodb_cr". For MongoDB version 3.x or later,
   * "default" is "scram_sha_1". This setting isn't used when AuthType is set to "no".
   */
  authMechanism?: AuthMechanism;
  /**
   * Specifies either document or table mode. Default value is "none". Specify "none" to use
   * document mode. Specify "one" to use table mode.
   */
  nestingLevel?: NestingLevel;
  /**
   * Specifies whether the document ID is added to the target table. Use this setting when
   * NestingLevel is set to "none". Set ExtractDocId to "true" when using multi-document
   * transactions with CDC. Default value is "false".
   */
  extractDocId?: string;
  /**
   * Indicates the number of documents to preview to determine the document organization. Use this
   * setting when NestingLevel is set to "one". Must be a positive value greater than 0. Default
   * value is 1000.
   */
  docsToInvestigate?: string;
  /**
   * The MongoDB database name. This setting isn't used when AuthType is set to "no". The default is
   * "admin".
   */
  authSource?: string;
  /**
   * The KMS key identifier that is used to encrypt the content on the replication instance. If you
   * don't specify a value for the KmsKeyId parameter, then DMS uses your default encryption key.
   * KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web
   * Services account has a different default encryption key for each Amazon Web Services Region.
   */
  kmsKeyId?: string;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the MongoDB endpoint. You can specify one of two
   * sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both. For more
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the
   * MongoDB endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /**
   * If true, DMS retrieves the entire document from the MongoDB source during migration. This may
   * cause a migration failure if the server response exceeds bandwidth limits. To fetch only
   * updates and deletes during migration, set this parameter to false.
   */
  useUpdateLookUp?: boolean;
  /**
   * If true, DMS replicates data to shard collections. DMS only uses this setting if the target
   * endpoint is a DocumentDB elastic cluster. When this setting is true, note the following: You
   * must set TargetTablePrepMode to nothing. DMS automatically sets useUpdateLookup to false.
   */
  replicateShardCollections?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mongoDbSettingsSchema: Schema<MongoDbSettings> = s.object<MongoDbSettings>(
  {
    username: s.optional(s.string()),
    password: s.optional(s.string()),
    serverName: s.optional(s.string()),
    port: s.optional(s.int()),
    databaseName: s.optional(s.string()),
    authType: s.optional(s.lazy(() => authTypeSchema)),
    authMechanism: s.optional(s.lazy(() => authMechanismSchema)),
    nestingLevel: s.optional(s.lazy(() => nestingLevelSchema)),
    extractDocId: s.optional(s.string()),
    docsToInvestigate: s.optional(s.string()),
    authSource: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    secretsManagerSecretId: s.optional(s.string()),
    useUpdateLookUp: s.optional(s.boolean()),
    replicateShardCollections: s.optional(s.boolean()),
    _keysMap: {
      username: "Username",
      password: "Password",
      serverName: "ServerName",
      port: "Port",
      databaseName: "DatabaseName",
      authType: "AuthType",
      authMechanism: "AuthMechanism",
      nestingLevel: "NestingLevel",
      extractDocId: "ExtractDocId",
      docsToInvestigate: "DocsToInvestigate",
      authSource: "AuthSource",
      kmsKeyId: "KmsKeyId",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      secretsManagerSecretId: "SecretsManagerSecretId",
      useUpdateLookUp: "UseUpdateLookUp",
      replicateShardCollections: "ReplicateShardCollections",
    },
  },
  { additionalProperties: s.json() },
);

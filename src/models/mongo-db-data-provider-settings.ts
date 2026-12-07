import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authMechanismAwsDatabaseMigrationServiceDataProviderApiSchema,
  type AuthMechanismAwsDatabaseMigrationServiceDataProviderApi,
} from "./auth-mechanism-aws-database-migration-service-data-provider-api.js";
import {
  authTypeAwsDatabaseMigrationServiceDataProviderApiSchema,
  type AuthTypeAwsDatabaseMigrationServiceDataProviderApi,
} from "./auth-type-aws-database-migration-service-data-provider-api.js";
import {
  sslModeMongoDbDataProviderSettingsSchema,
  type SslModeMongoDbDataProviderSettings,
} from "./ssl-mode-mongo-db-data-provider-settings.js";

export type MongoDbDataProviderSettings = {
  /** The name of the MongoDB server. */
  serverName?: string;
  /** The port value for the MongoDB data provider. */
  port?: number;
  /** The database name on the MongoDB data provider. */
  databaseName?: string;
  /** The SSL mode used to connect to the MongoDB data provider. The default value is none. */
  sslMode?: SslModeMongoDbDataProviderSettings;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /** The authentication type for the database connection. Valid values are PASSWORD or NO. */
  authType?: AuthTypeAwsDatabaseMigrationServiceDataProviderApi;
  /**
   * The MongoDB database name. This setting isn't used when AuthType is set to "no". The default is
   * "admin".
   */
  authSource?: string;
  /**
   * The authentication method for connecting to the data provider. Valid values are DEFAULT,
   * MONGODB_CR, or SCRAM_SHA_1.
   */
  authMechanism?: AuthMechanismAwsDatabaseMigrationServiceDataProviderApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mongoDbDataProviderSettingsSchema: Schema<MongoDbDataProviderSettings> =
  s.object<MongoDbDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeMongoDbDataProviderSettingsSchema)),
      certificateArn: s.optional(s.string()),
      authType: s.optional(s.lazy(() => authTypeAwsDatabaseMigrationServiceDataProviderApiSchema)),
      authSource: s.optional(s.string()),
      authMechanism: s.optional(s.lazy(() => authMechanismAwsDatabaseMigrationServiceDataProviderApiSchema)),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        sslMode: "SslMode",
        certificateArn: "CertificateArn",
        authType: "AuthType",
        authSource: "AuthSource",
        authMechanism: "AuthMechanism",
      },
    },
    { additionalProperties: s.json() },
  );

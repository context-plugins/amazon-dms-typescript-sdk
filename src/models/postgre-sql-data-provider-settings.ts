import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeAwsDatabaseMigrationServiceDataProviderApiSchema,
  type SslModeAwsDatabaseMigrationServiceDataProviderApi,
} from "./ssl-mode-aws-database-migration-service-data-provider-api.js";

export type PostgreSqlDataProviderSettings = {
  /** The name of the PostgreSQL server. */
  serverName?: string;
  /** The port value for the PostgreSQL data provider. */
  port?: number;
  /** The database name on the PostgreSQL data provider. */
  databaseName?: string;
  /** The SSL mode used to connect to the PostgreSQL data provider. The default value is none. */
  sslMode?: SslModeAwsDatabaseMigrationServiceDataProviderApi;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /**
   * The path for the Amazon S3 bucket that the application uses for accessing the user-defined
   * schema.
   */
  s3Path?: string;
  /** The ARN for the role the application uses to access its Amazon S3 bucket. */
  s3AccessRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postgreSqlDataProviderSettingsSchema: Schema<PostgreSqlDataProviderSettings> =
  s.object<PostgreSqlDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeAwsDatabaseMigrationServiceDataProviderApiSchema)),
      certificateArn: s.optional(s.string()),
      s3Path: s.optional(s.string()),
      s3AccessRoleArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        sslMode: "SslMode",
        certificateArn: "CertificateArn",
        s3Path: "S3Path",
        s3AccessRoleArn: "S3AccessRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftDataProviderSettings = {
  /** The name of the Amazon Redshift server. */
  serverName?: string;
  /** The port value for the Amazon Redshift data provider. */
  port?: number;
  /** The database name on the Amazon Redshift data provider. */
  databaseName?: string;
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

export const redshiftDataProviderSettingsSchema: Schema<RedshiftDataProviderSettings> =
  s.object<RedshiftDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      s3Path: s.optional(s.string()),
      s3AccessRoleArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        s3Path: "S3Path",
        s3AccessRoleArn: "S3AccessRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );

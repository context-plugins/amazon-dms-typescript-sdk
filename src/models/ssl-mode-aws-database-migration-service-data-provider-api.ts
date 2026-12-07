import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the PostgreSQL data provider. The default value is none. */
export const SslModeAwsDatabaseMigrationServiceDataProviderApi = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeAwsDatabaseMigrationServiceDataProviderApi =
  | (typeof SslModeAwsDatabaseMigrationServiceDataProviderApi)[keyof typeof SslModeAwsDatabaseMigrationServiceDataProviderApi]
  | (string & {});

export const sslModeAwsDatabaseMigrationServiceDataProviderApiSchema: EnumSchema<SslModeAwsDatabaseMigrationServiceDataProviderApi> =
  s.enumOf<SslModeAwsDatabaseMigrationServiceDataProviderApi>(
    SslModeAwsDatabaseMigrationServiceDataProviderApi,
  );

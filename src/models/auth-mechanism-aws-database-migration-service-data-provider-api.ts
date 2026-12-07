import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authentication method for connecting to the data provider. Valid values are DEFAULT,
 * MONGODB_CR, or SCRAM_SHA_1.
 */
export const AuthMechanismAwsDatabaseMigrationServiceDataProviderApi = {
  Default: "default",
  MongodbCr: "mongodb_cr",
  ScramSha1: "scram_sha_1",
} as const;
export type AuthMechanismAwsDatabaseMigrationServiceDataProviderApi =
  | (typeof AuthMechanismAwsDatabaseMigrationServiceDataProviderApi)[keyof typeof AuthMechanismAwsDatabaseMigrationServiceDataProviderApi]
  | (string & {});

export const authMechanismAwsDatabaseMigrationServiceDataProviderApiSchema: EnumSchema<AuthMechanismAwsDatabaseMigrationServiceDataProviderApi> =
  s.enumOf<AuthMechanismAwsDatabaseMigrationServiceDataProviderApi>(
    AuthMechanismAwsDatabaseMigrationServiceDataProviderApi,
  );

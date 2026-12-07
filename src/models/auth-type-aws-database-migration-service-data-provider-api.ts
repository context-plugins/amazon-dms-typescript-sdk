import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The authentication type for the database connection. Valid values are PASSWORD or NO. */
export const AuthTypeAwsDatabaseMigrationServiceDataProviderApi = {
  No: "no",
  Password: "password",
} as const;
export type AuthTypeAwsDatabaseMigrationServiceDataProviderApi =
  | (typeof AuthTypeAwsDatabaseMigrationServiceDataProviderApi)[keyof typeof AuthTypeAwsDatabaseMigrationServiceDataProviderApi]
  | (string & {});

export const authTypeAwsDatabaseMigrationServiceDataProviderApiSchema: EnumSchema<AuthTypeAwsDatabaseMigrationServiceDataProviderApi> =
  s.enumOf<AuthTypeAwsDatabaseMigrationServiceDataProviderApi>(
    AuthTypeAwsDatabaseMigrationServiceDataProviderApi,
  );

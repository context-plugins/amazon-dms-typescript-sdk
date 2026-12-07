import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Options for reload. Specify data-reload to reload the data and re-validate it if validation is
 * enabled. Specify validate-only to re-validate the table. This option applies only when validation
 * is enabled for the replication.
 */
export const ReloadOptionAwsDatabaseMigrationServiceOperationsApi = {
  DataReload: "data-reload",
  ValidateOnly: "validate-only",
} as const;
export type ReloadOptionAwsDatabaseMigrationServiceOperationsApi =
  | (typeof ReloadOptionAwsDatabaseMigrationServiceOperationsApi)[keyof typeof ReloadOptionAwsDatabaseMigrationServiceOperationsApi]
  | (string & {});

export const reloadOptionAwsDatabaseMigrationServiceOperationsApiSchema: EnumSchema<ReloadOptionAwsDatabaseMigrationServiceOperationsApi> =
  s.enumOf<ReloadOptionAwsDatabaseMigrationServiceOperationsApi>(
    ReloadOptionAwsDatabaseMigrationServiceOperationsApi,
  );

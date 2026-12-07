import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The release status of the replication instance version. */
export const ReleaseStatusAwsDatabaseMigrationServiceOperationsApi = {
  Beta: "beta",
  Prod: "prod",
} as const;
export type ReleaseStatusAwsDatabaseMigrationServiceOperationsApi =
  | (typeof ReleaseStatusAwsDatabaseMigrationServiceOperationsApi)[keyof typeof ReleaseStatusAwsDatabaseMigrationServiceOperationsApi]
  | (string & {});

export const releaseStatusAwsDatabaseMigrationServiceOperationsApiSchema: EnumSchema<ReleaseStatusAwsDatabaseMigrationServiceOperationsApi> =
  s.enumOf<ReleaseStatusAwsDatabaseMigrationServiceOperationsApi>(
    ReleaseStatusAwsDatabaseMigrationServiceOperationsApi,
  );

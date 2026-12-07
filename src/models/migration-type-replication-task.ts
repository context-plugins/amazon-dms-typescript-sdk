import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of migration. */
export const MigrationTypeReplicationTask = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type MigrationTypeReplicationTask =
  | (typeof MigrationTypeReplicationTask)[keyof typeof MigrationTypeReplicationTask]
  | (string & {});

export const migrationTypeReplicationTaskSchema: EnumSchema<MigrationTypeReplicationTask> =
  s.enumOf<MigrationTypeReplicationTask>(MigrationTypeReplicationTask);

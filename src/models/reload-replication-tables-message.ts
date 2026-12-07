import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reloadOptionAwsDatabaseMigrationServiceOperationsApiSchema,
  type ReloadOptionAwsDatabaseMigrationServiceOperationsApi,
} from "./reload-option-aws-database-migration-service-operations-api.js";
import { tableToReloadSchema, type TableToReload } from "./table-to-reload.js";

export type ReloadReplicationTablesMessage = {
  /** The Amazon Resource Name of the replication config for which to reload tables. */
  replicationConfigArn: string;
  /** The list of tables to reload. */
  tablesToReload: TableToReload[];
  /**
   * Options for reload. Specify data-reload to reload the data and re-validate it if validation is
   * enabled. Specify validate-only to re-validate the table. This option applies only when
   * validation is enabled for the replication.
   */
  reloadOption?: ReloadOptionAwsDatabaseMigrationServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reloadReplicationTablesMessageSchema: Schema<ReloadReplicationTablesMessage> =
  s.object<ReloadReplicationTablesMessage>(
    {
      replicationConfigArn: s.string(),
      tablesToReload: s.array(s.lazy(() => tableToReloadSchema)),
      reloadOption: s.optional(s.lazy(() => reloadOptionAwsDatabaseMigrationServiceOperationsApiSchema)),
      _keysMap: {
        replicationConfigArn: "ReplicationConfigArn",
        tablesToReload: "TablesToReload",
        reloadOption: "ReloadOption",
      },
    },
    { additionalProperties: s.json() },
  );

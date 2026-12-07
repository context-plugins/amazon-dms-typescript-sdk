import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reloadOptionSchema, type ReloadOption } from "./reload-option.js";
import { tableToReloadSchema, type TableToReload } from "./table-to-reload.js";

export type ReloadTablesMessage = {
  /** The Amazon Resource Name (ARN) of the replication task. */
  replicationTaskArn: string;
  /** The name and schema of the table to be reloaded. */
  tablesToReload: TableToReload[];
  /**
   * Options for reload. Specify data-reload to reload the data and re-validate it if validation is
   * enabled. Specify validate-only to re-validate the table. This option applies only when
   * validation is enabled for the task. Valid values: data-reload, validate-only Default value is
   * data-reload.
   */
  reloadOption?: ReloadOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reloadTablesMessageSchema: Schema<ReloadTablesMessage> = s.object<ReloadTablesMessage>(
  {
    replicationTaskArn: s.string(),
    tablesToReload: s.array(s.lazy(() => tableToReloadSchema)),
    reloadOption: s.optional(s.lazy(() => reloadOptionSchema)),
    _keysMap: {
      replicationTaskArn: "ReplicationTaskArn",
      tablesToReload: "TablesToReload",
      reloadOption: "ReloadOption",
    },
  },
  { additionalProperties: s.json() },
);

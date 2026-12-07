import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Options for reload. Specify data-reload to reload the data and re-validate it if validation is
 * enabled. Specify validate-only to re-validate the table. This option applies only when validation
 * is enabled for the task. Valid values: data-reload, validate-only Default value is data-reload.
 */
export const ReloadOptionReloadTablesMessage = {
  DataReload: "data-reload",
  ValidateOnly: "validate-only",
} as const;
export type ReloadOptionReloadTablesMessage =
  | (typeof ReloadOptionReloadTablesMessage)[keyof typeof ReloadOptionReloadTablesMessage]
  | (string & {});

export const reloadOptionReloadTablesMessageSchema: EnumSchema<ReloadOptionReloadTablesMessage> =
  s.enumOf<ReloadOptionReloadTablesMessage>(ReloadOptionReloadTablesMessage);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the default behavior of the replication's handling of PostgreSQL- compatible endpoints
 * that require some additional configuration, such as Babelfish endpoints.
 */
export const DatabaseMode = {
  Default: "default",
  Babelfish: "babelfish",
} as const;
export type DatabaseMode = (typeof DatabaseMode)[keyof typeof DatabaseMode] | (string & {});

export const databaseModeSchema: EnumSchema<DatabaseMode> = s.enumOf<DatabaseMode>(DatabaseMode);

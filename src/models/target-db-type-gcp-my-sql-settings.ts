import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies where to migrate source tables on the target, either to a single database or multiple
 * databases. Example: targetDbType=MULTIPLE_DATABASES
 */
export const TargetDbTypeGcpMySqlSettings = {
  SpecificDatabase: "specific-database",
  MultipleDatabases: "multiple-databases",
} as const;
export type TargetDbTypeGcpMySqlSettings =
  | (typeof TargetDbTypeGcpMySqlSettings)[keyof typeof TargetDbTypeGcpMySqlSettings]
  | (string & {});

export const targetDbTypeGcpMySqlSettingsSchema: EnumSchema<TargetDbTypeGcpMySqlSettings> =
  s.enumOf<TargetDbTypeGcpMySqlSettings>(TargetDbTypeGcpMySqlSettings);

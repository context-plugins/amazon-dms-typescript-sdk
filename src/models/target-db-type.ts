import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies where to migrate source tables on the target, either to a single database or multiple
 * databases. If you specify SPECIFIC_DATABASE, specify the database name using the DatabaseName
 * parameter of the Endpoint object. Example: targetDbType=MULTIPLE_DATABASES
 */
export const TargetDbType = {
  SpecificDatabase: "specific-database",
  MultipleDatabases: "multiple-databases",
} as const;
export type TargetDbType = (typeof TargetDbType)[keyof typeof TargetDbType] | (string & {});

export const targetDbTypeSchema: EnumSchema<TargetDbType> = s.enumOf<TargetDbType>(TargetDbType);

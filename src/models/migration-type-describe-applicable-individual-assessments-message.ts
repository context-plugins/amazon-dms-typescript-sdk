import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Name of the migration type that each provided individual assessment must support. */
export const MigrationTypeDescribeApplicableIndividualAssessmentsMessage = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type MigrationTypeDescribeApplicableIndividualAssessmentsMessage =
  | (typeof MigrationTypeDescribeApplicableIndividualAssessmentsMessage)[keyof typeof MigrationTypeDescribeApplicableIndividualAssessmentsMessage]
  | (string & {});

export const migrationTypeDescribeApplicableIndividualAssessmentsMessageSchema: EnumSchema<MigrationTypeDescribeApplicableIndividualAssessmentsMessage> =
  s.enumOf<MigrationTypeDescribeApplicableIndividualAssessmentsMessage>(
    MigrationTypeDescribeApplicableIndividualAssessmentsMessage,
  );

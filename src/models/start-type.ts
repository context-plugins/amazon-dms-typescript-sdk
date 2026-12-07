import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the start type for the data migration. Valid values include start-replication,
 * reload-target, and resume-processing.
 */
export const StartType = {
  ReloadTarget: "reload-target",
  ResumeProcessing: "resume-processing",
  StartReplication: "start-replication",
} as const;
export type StartType = (typeof StartType)[keyof typeof StartType] | (string & {});

export const startTypeSchema: EnumSchema<StartType> = s.enumOf<StartType>(StartType);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the collector version is up to date. */
export const VersionStatus = {
  UpToDate: "UP_TO_DATE",
  Outdated: "OUTDATED",
  Unsupported: "UNSUPPORTED",
} as const;
export type VersionStatus = (typeof VersionStatus)[keyof typeof VersionStatus] | (string & {});

export const versionStatusSchema: EnumSchema<VersionStatus> = s.enumOf<VersionStatus>(VersionStatus);

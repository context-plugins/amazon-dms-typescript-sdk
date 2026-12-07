import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The value returned when the specified EngineVersion of the replication instance is in Beta or
 * test mode. This indicates some features might not work as expected. DMS supports the
 * ReleaseStatus parameter in versions 3.1.4 and later.
 */
export const ReleaseStatus = {
  Beta: "beta",
  Prod: "prod",
} as const;
export type ReleaseStatus = (typeof ReleaseStatus)[keyof typeof ReleaseStatus] | (string & {});

export const releaseStatusSchema: EnumSchema<ReleaseStatus> = s.enumOf<ReleaseStatus>(ReleaseStatus);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteReplicationConfig = {
  AmazonDmSv20160101DeleteReplicationConfig: "AmazonDMSv20160101.DeleteReplicationConfig",
} as const;
export type XAmzTargetDeleteReplicationConfig =
  | (typeof XAmzTargetDeleteReplicationConfig)[keyof typeof XAmzTargetDeleteReplicationConfig]
  | (string & {});

export const xAmzTargetDeleteReplicationConfigSchema: EnumSchema<XAmzTargetDeleteReplicationConfig> =
  s.enumOf<XAmzTargetDeleteReplicationConfig>(XAmzTargetDeleteReplicationConfig);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyReplicationConfig = {
  AmazonDmSv20160101ModifyReplicationConfig: "AmazonDMSv20160101.ModifyReplicationConfig",
} as const;
export type XAmzTargetModifyReplicationConfig =
  | (typeof XAmzTargetModifyReplicationConfig)[keyof typeof XAmzTargetModifyReplicationConfig]
  | (string & {});

export const xAmzTargetModifyReplicationConfigSchema: EnumSchema<XAmzTargetModifyReplicationConfig> =
  s.enumOf<XAmzTargetModifyReplicationConfig>(XAmzTargetModifyReplicationConfig);

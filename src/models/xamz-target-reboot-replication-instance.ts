import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRebootReplicationInstance = {
  AmazonDmSv20160101RebootReplicationInstance: "AmazonDMSv20160101.RebootReplicationInstance",
} as const;
export type XAmzTargetRebootReplicationInstance =
  | (typeof XAmzTargetRebootReplicationInstance)[keyof typeof XAmzTargetRebootReplicationInstance]
  | (string & {});

export const xAmzTargetRebootReplicationInstanceSchema: EnumSchema<XAmzTargetRebootReplicationInstance> =
  s.enumOf<XAmzTargetRebootReplicationInstance>(XAmzTargetRebootReplicationInstance);

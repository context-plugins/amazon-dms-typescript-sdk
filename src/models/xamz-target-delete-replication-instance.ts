import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteReplicationInstance = {
  AmazonDmSv20160101DeleteReplicationInstance: "AmazonDMSv20160101.DeleteReplicationInstance",
} as const;
export type XAmzTargetDeleteReplicationInstance =
  | (typeof XAmzTargetDeleteReplicationInstance)[keyof typeof XAmzTargetDeleteReplicationInstance]
  | (string & {});

export const xAmzTargetDeleteReplicationInstanceSchema: EnumSchema<XAmzTargetDeleteReplicationInstance> =
  s.enumOf<XAmzTargetDeleteReplicationInstance>(XAmzTargetDeleteReplicationInstance);

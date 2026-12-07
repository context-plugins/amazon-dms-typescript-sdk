import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyReplicationInstance = {
  AmazonDmSv20160101ModifyReplicationInstance: "AmazonDMSv20160101.ModifyReplicationInstance",
} as const;
export type XAmzTargetModifyReplicationInstance =
  | (typeof XAmzTargetModifyReplicationInstance)[keyof typeof XAmzTargetModifyReplicationInstance]
  | (string & {});

export const xAmzTargetModifyReplicationInstanceSchema: EnumSchema<XAmzTargetModifyReplicationInstance> =
  s.enumOf<XAmzTargetModifyReplicationInstance>(XAmzTargetModifyReplicationInstance);

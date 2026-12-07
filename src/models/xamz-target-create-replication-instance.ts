import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateReplicationInstance = {
  AmazonDmSv20160101CreateReplicationInstance: "AmazonDMSv20160101.CreateReplicationInstance",
} as const;
export type XAmzTargetCreateReplicationInstance =
  | (typeof XAmzTargetCreateReplicationInstance)[keyof typeof XAmzTargetCreateReplicationInstance]
  | (string & {});

export const xAmzTargetCreateReplicationInstanceSchema: EnumSchema<XAmzTargetCreateReplicationInstance> =
  s.enumOf<XAmzTargetCreateReplicationInstance>(XAmzTargetCreateReplicationInstance);

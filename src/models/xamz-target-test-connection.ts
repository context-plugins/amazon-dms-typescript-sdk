import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTestConnection = {
  AmazonDmSv20160101TestConnection: "AmazonDMSv20160101.TestConnection",
} as const;
export type XAmzTargetTestConnection =
  | (typeof XAmzTargetTestConnection)[keyof typeof XAmzTargetTestConnection]
  | (string & {});

export const xAmzTargetTestConnectionSchema: EnumSchema<XAmzTargetTestConnection> =
  s.enumOf<XAmzTargetTestConnection>(XAmzTargetTestConnection);

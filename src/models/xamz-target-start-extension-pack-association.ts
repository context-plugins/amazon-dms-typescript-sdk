import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartExtensionPackAssociation = {
  AmazonDmSv20160101StartExtensionPackAssociation: "AmazonDMSv20160101.StartExtensionPackAssociation",
} as const;
export type XAmzTargetStartExtensionPackAssociation =
  | (typeof XAmzTargetStartExtensionPackAssociation)[keyof typeof XAmzTargetStartExtensionPackAssociation]
  | (string & {});

export const xAmzTargetStartExtensionPackAssociationSchema: EnumSchema<XAmzTargetStartExtensionPackAssociation> =
  s.enumOf<XAmzTargetStartExtensionPackAssociation>(XAmzTargetStartExtensionPackAssociation);

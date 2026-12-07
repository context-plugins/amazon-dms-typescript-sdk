import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveTagsFromResource = {
  AmazonDmSv20160101RemoveTagsFromResource: "AmazonDMSv20160101.RemoveTagsFromResource",
} as const;
export type XAmzTargetRemoveTagsFromResource =
  | (typeof XAmzTargetRemoveTagsFromResource)[keyof typeof XAmzTargetRemoveTagsFromResource]
  | (string & {});

export const xAmzTargetRemoveTagsFromResourceSchema: EnumSchema<XAmzTargetRemoveTagsFromResource> =
  s.enumOf<XAmzTargetRemoveTagsFromResource>(XAmzTargetRemoveTagsFromResource);

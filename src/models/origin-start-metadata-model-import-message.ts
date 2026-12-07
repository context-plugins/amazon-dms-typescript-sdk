import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the metadata tree to import into. You cannot import from a virtual target data
 * provider.
 */
export const OriginStartMetadataModelImportMessage = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type OriginStartMetadataModelImportMessage =
  | (typeof OriginStartMetadataModelImportMessage)[keyof typeof OriginStartMetadataModelImportMessage]
  | (string & {});

export const originStartMetadataModelImportMessageSchema: EnumSchema<OriginStartMetadataModelImportMessage> =
  s.enumOf<OriginStartMetadataModelImportMessage>(OriginStartMetadataModelImportMessage);

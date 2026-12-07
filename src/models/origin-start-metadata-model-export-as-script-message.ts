import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the metadata tree to export from. */
export const OriginStartMetadataModelExportAsScriptMessage = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type OriginStartMetadataModelExportAsScriptMessage =
  | (typeof OriginStartMetadataModelExportAsScriptMessage)[keyof typeof OriginStartMetadataModelExportAsScriptMessage]
  | (string & {});

export const originStartMetadataModelExportAsScriptMessageSchema: EnumSchema<OriginStartMetadataModelExportAsScriptMessage> =
  s.enumOf<OriginStartMetadataModelExportAsScriptMessage>(OriginStartMetadataModelExportAsScriptMessage);

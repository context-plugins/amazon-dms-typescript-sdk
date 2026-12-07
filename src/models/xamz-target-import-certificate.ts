import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetImportCertificate = {
  AmazonDmSv20160101ImportCertificate: "AmazonDMSv20160101.ImportCertificate",
} as const;
export type XAmzTargetImportCertificate =
  | (typeof XAmzTargetImportCertificate)[keyof typeof XAmzTargetImportCertificate]
  | (string & {});

export const xAmzTargetImportCertificateSchema: EnumSchema<XAmzTargetImportCertificate> =
  s.enumOf<XAmzTargetImportCertificate>(XAmzTargetImportCertificate);

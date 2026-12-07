import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCertificates = {
  AmazonDmSv20160101DescribeCertificates: "AmazonDMSv20160101.DescribeCertificates",
} as const;
export type XAmzTargetDescribeCertificates =
  | (typeof XAmzTargetDescribeCertificates)[keyof typeof XAmzTargetDescribeCertificates]
  | (string & {});

export const xAmzTargetDescribeCertificatesSchema: EnumSchema<XAmzTargetDescribeCertificates> =
  s.enumOf<XAmzTargetDescribeCertificates>(XAmzTargetDescribeCertificates);

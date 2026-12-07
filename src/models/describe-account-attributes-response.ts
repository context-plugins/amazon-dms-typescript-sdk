import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountQuotaSchema, type AccountQuota } from "./account-quota.js";

export type DescribeAccountAttributesResponse = {
  /** Account quota information. */
  accountQuotas?: AccountQuota[];
  /**
   * A unique DMS identifier for an account in a particular Amazon Web Services Region. The value of
   * this identifier has the following format: c99999999999. DMS uses this identifier to name
   * artifacts. For example, DMS uses this identifier to name the default Amazon S3 bucket for
   * storing task assessment reports in a given Amazon Web Services Region. The format of this S3
   * bucket name is the following: dms-AccountNumber-UniqueAccountIdentifier. Here is an example
   * name for this default S3 bucket: dms-111122223333-c44445555666. DMS supports the
   * UniqueAccountIdentifier parameter in versions 3.1.4 and lat
   */
  uniqueAccountIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountAttributesResponseSchema: Schema<DescribeAccountAttributesResponse> =
  s.object<DescribeAccountAttributesResponse>(
    {
      accountQuotas: s.optional(s.array(s.lazy(() => accountQuotaSchema))),
      uniqueAccountIdentifier: s.optional(s.string()),
      _keysMap: {
        accountQuotas: "AccountQuotas",
        uniqueAccountIdentifier: "UniqueAccountIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountQuota = {
  /** The name of the DMS quota for this Amazon Web Services account. */
  accountQuotaName?: string;
  /** The amount currently used toward the quota maximum. */
  used?: number;
  /** The maximum allowed value for the quota. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountQuotaSchema: Schema<AccountQuota> = s.object<AccountQuota>(
  {
    accountQuotaName: s.optional(s.string()),
    used: s.optional(s.int()),
    max: s.optional(s.int()),
    _keysMap: {
      accountQuotaName: "AccountQuotaName",
      used: "Used",
      max: "Max",
    },
  },
  { additionalProperties: s.json() },
);

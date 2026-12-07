import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this attribute to minimize the need to access the backup log and enable DMS to prevent
 * truncation using one of the following two methods. Start transactions in the database: This is
 * the default method. When this method is used, DMS prevents TLOG truncation by mimicking a
 * transaction in the database. As long as such a transaction is open, changes that appear after the
 * transaction started aren't truncated. If you need Microsoft Replication to be enabled in your
 * database, then you must choose this method. Exclusively use sp_repldone within a single task:
 * When this method is used, DMS reads th
 */
export const SafeguardPolicy = {
  RelyOnSqlServerReplicationAgent: "rely-on-sql-server-replication-agent",
  ExclusiveAutomaticTruncation: "exclusive-automatic-truncation",
  SharedAutomaticTruncation: "shared-automatic-truncation",
} as const;
export type SafeguardPolicy = (typeof SafeguardPolicy)[keyof typeof SafeguardPolicy] | (string & {});

export const safeguardPolicySchema: EnumSchema<SafeguardPolicy> = s.enumOf<SafeguardPolicy>(SafeguardPolicy);

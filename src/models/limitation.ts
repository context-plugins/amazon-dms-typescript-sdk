import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Limitation = {
  /** The identifier of the source database. */
  databaseId?: string;
  /**
   * The name of the target engine that Fleet Advisor should use in the target engine
   * recommendation. Valid values include "rds-aurora-mysql", "rds-aurora-postgresql", "rds-mysql",
   * "rds-oracle", "rds-sql-server", and "rds-postgresql".
   */
  engineName?: string;
  /**
   * The name of the limitation. Describes unsupported database features, migration action items,
   * and other limitations.
   */
  name?: string;
  /**
   * A description of the limitation. Provides additional information about the limitation, and
   * includes recommended actions that you can take to address or avoid this limitation.
   */
  description?: string;
  /**
   * The impact of the limitation. You can use this parameter to prioritize limitations that you
   * want to address. Valid values include "Blocker", "High", "Medium", and "Low".
   */
  impact?: string;
  /** The type of the limitation, such as action required, upgrade required, and limited feature. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const limitationSchema: Schema<Limitation> = s.object<Limitation>(
  {
    databaseId: s.optional(s.string()),
    engineName: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    impact: s.optional(s.string()),
    type: s.optional(s.string()),
    _keysMap: {
      databaseId: "DatabaseId",
      engineName: "EngineName",
      name: "Name",
      description: "Description",
      impact: "Impact",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);

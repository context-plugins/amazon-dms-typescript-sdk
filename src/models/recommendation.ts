import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationDataSchema, type RecommendationData } from "./recommendation-data.js";
import { recommendationSettingsSchema, type RecommendationSettings } from "./recommendation-settings.js";

export type Recommendation = {
  /** The identifier of the source database for which Fleet Advisor provided this recommendation. */
  databaseId?: string;
  /**
   * The name of the target engine. Valid values include "rds-aurora-mysql",
   * "rds-aurora-postgresql", "rds-mysql", "rds-oracle", "rds-sql-server", and "rds-postgresql".
   */
  engineName?: string;
  /** The date when Fleet Advisor created the target engine recommendation. */
  createdDate?: string;
  /**
   * The status of the target engine recommendation. Valid values include "alternate",
   * "in-progress", "not-viable", and "recommended".
   */
  status?: string;
  /** Indicates that this target is the rightsized migration destination. */
  preferred?: boolean;
  settings?: RecommendationSettings;
  data?: RecommendationData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSchema: Schema<Recommendation> = s.object<Recommendation>(
  {
    databaseId: s.optional(s.string()),
    engineName: s.optional(s.string()),
    createdDate: s.optional(s.string()),
    status: s.optional(s.string()),
    preferred: s.optional(s.boolean()),
    settings: s.optional(s.lazy(() => recommendationSettingsSchema)),
    data: s.optional(s.lazy(() => recommendationDataSchema)),
    _keysMap: {
      databaseId: "DatabaseId",
      engineName: "EngineName",
      createdDate: "CreatedDate",
      status: "Status",
      preferred: "Preferred",
      settings: "Settings",
      data: "Data",
    },
  },
  { additionalProperties: s.json() },
);

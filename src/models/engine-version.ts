import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  releaseStatusAwsDatabaseMigrationServiceOperationsApiSchema,
  type ReleaseStatusAwsDatabaseMigrationServiceOperationsApi,
} from "./release-status-aws-database-migration-service-operations-api.js";

export type EngineVersion = {
  /** The version number of the replication instance. */
  version?: string;
  /**
   * The lifecycle status of the replication instance version. Valid values are DEPRECATED,
   * DEFAULT_VERSION, and ACTIVE.
   */
  lifecycle?: string;
  /** The release status of the replication instance version. */
  releaseStatus?: ReleaseStatusAwsDatabaseMigrationServiceOperationsApi;
  /** The date when the replication instance version became publicly available. */
  launchDate?: Date;
  /**
   * The date when the replication instance will be automatically upgraded. This setting only
   * applies if the auto-minor-version setting is enabled.
   */
  autoUpgradeDate?: Date;
  /**
   * The date when the replication instance version will be deprecated and can no longer be
   * requested.
   */
  deprecationDate?: Date;
  /** The date when the replication instance will have a version upgrade forced. */
  forceUpgradeDate?: Date;
  /** The list of valid replication instance versions that you can upgrade to. */
  availableUpgrades?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engineVersionSchema: Schema<EngineVersion> = s.object<EngineVersion>(
  {
    version: s.optional(s.string()),
    lifecycle: s.optional(s.string()),
    releaseStatus: s.optional(s.lazy(() => releaseStatusAwsDatabaseMigrationServiceOperationsApiSchema)),
    launchDate: s.optional(s.dateTime()),
    autoUpgradeDate: s.optional(s.dateTime()),
    deprecationDate: s.optional(s.dateTime()),
    forceUpgradeDate: s.optional(s.dateTime()),
    availableUpgrades: s.optional(s.array(s.string())),
    _keysMap: {
      version: "Version",
      lifecycle: "Lifecycle",
      releaseStatus: "ReleaseStatus",
      launchDate: "LaunchDate",
      autoUpgradeDate: "AutoUpgradeDate",
      deprecationDate: "DeprecationDate",
      forceUpgradeDate: "ForceUpgradeDate",
      availableUpgrades: "AvailableUpgrades",
    },
  },
  { additionalProperties: s.json() },
);

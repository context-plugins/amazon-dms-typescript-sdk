import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectorStatusSchema, type CollectorStatus } from "./collector-status.js";

export type CollectorHealthCheck = {
  /** The status of the Fleet Advisor collector. */
  collectorStatus?: CollectorStatus;
  /** Whether the local collector can access its Amazon S3 bucket. */
  localCollectorS3Access?: boolean;
  /** Whether the web collector can access its Amazon S3 bucket. */
  webCollectorS3Access?: boolean;
  /**
   * Whether the role that you provided when creating the Fleet Advisor collector has sufficient
   * permissions to access the Fleet Advisor web collector.
   */
  webCollectorGrantedRoleBasedAccess?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectorHealthCheckSchema: Schema<CollectorHealthCheck> = s.object<CollectorHealthCheck>(
  {
    collectorStatus: s.optional(s.lazy(() => collectorStatusSchema)),
    localCollectorS3Access: s.optional(s.boolean()),
    webCollectorS3Access: s.optional(s.boolean()),
    webCollectorGrantedRoleBasedAccess: s.optional(s.boolean()),
    _keysMap: {
      collectorStatus: "CollectorStatus",
      localCollectorS3Access: "LocalCollectorS3Access",
      webCollectorS3Access: "WebCollectorS3Access",
      webCollectorGrantedRoleBasedAccess: "WebCollectorGrantedRoleBasedAccess",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectorHealthCheckSchema, type CollectorHealthCheck } from "./collector-health-check.js";
import { inventoryDataSchema, type InventoryData } from "./inventory-data.js";
import { versionStatusSchema, type VersionStatus } from "./version-status.js";

export type CollectorResponse = {
  /** The reference ID of the Fleet Advisor collector. */
  collectorReferencedId?: string;
  /** The name of the Fleet Advisor collector . */
  collectorName?: string;
  /**
   * The version of your Fleet Advisor collector, in semantic versioning format, for example 1.0.2
   */
  collectorVersion?: string;
  /** Whether the collector version is up to date. */
  versionStatus?: VersionStatus;
  /** A summary description of the Fleet Advisor collector. */
  description?: string;
  /** The Amazon S3 bucket that the Fleet Advisor collector uses to store inventory metadata. */
  s3BucketName?: string;
  /** The IAM role that grants permissions to access the specified Amazon S3 bucket. */
  serviceAccessRoleArn?: string;
  collectorHealthCheck?: CollectorHealthCheck;
  /**
   * The timestamp of the last time the collector received data, in the following format:
   * 2022-01-24T19:04:02.596113Z
   */
  lastDataReceived?: string;
  /**
   * The timestamp when DMS registered the collector, in the following format:
   * 2022-01-24T19:04:02.596113Z
   */
  registeredDate?: string;
  /**
   * The timestamp when you created the collector, in the following format:
   * 2022-01-24T19:04:02.596113Z
   */
  createdDate?: string;
  /**
   * The timestamp when DMS last modified the collector, in the following format:
   * 2022-01-24T19:04:02.596113Z
   */
  modifiedDate?: string;
  inventoryData?: InventoryData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectorResponseSchema: Schema<CollectorResponse> = s.object<CollectorResponse>(
  {
    collectorReferencedId: s.optional(s.string()),
    collectorName: s.optional(s.string()),
    collectorVersion: s.optional(s.string()),
    versionStatus: s.optional(s.lazy(() => versionStatusSchema)),
    description: s.optional(s.string()),
    s3BucketName: s.optional(s.string()),
    serviceAccessRoleArn: s.optional(s.string()),
    collectorHealthCheck: s.optional(s.lazy(() => collectorHealthCheckSchema)),
    lastDataReceived: s.optional(s.string()),
    registeredDate: s.optional(s.string()),
    createdDate: s.optional(s.string()),
    modifiedDate: s.optional(s.string()),
    inventoryData: s.optional(s.lazy(() => inventoryDataSchema)),
    _keysMap: {
      collectorReferencedId: "CollectorReferencedId",
      collectorName: "CollectorName",
      collectorVersion: "CollectorVersion",
      versionStatus: "VersionStatus",
      description: "Description",
      s3BucketName: "S3BucketName",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      collectorHealthCheck: "CollectorHealthCheck",
      lastDataReceived: "LastDataReceived",
      registeredDate: "RegisteredDate",
      createdDate: "CreatedDate",
      modifiedDate: "ModifiedDate",
      inventoryData: "InventoryData",
    },
  },
  { additionalProperties: s.json() },
);

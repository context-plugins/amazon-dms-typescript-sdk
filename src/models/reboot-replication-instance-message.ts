import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RebootReplicationInstanceMessage = {
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn: string;
  /**
   * If this parameter is true, the reboot is conducted through a Multi-AZ failover. If the instance
   * isn't configured for Multi-AZ, then you can't specify true. ( --force-planned-failover and
   * --force-failover can't both be set to true.)
   */
  forceFailover?: boolean;
  /**
   * If this parameter is true, the reboot is conducted through a planned Multi-AZ failover where
   * resources are released and cleaned up prior to conducting the failover. If the instance isn''t
   * configured for Multi-AZ, then you can't specify true. ( --force-planned-failover and
   * --force-failover can't both be set to true.)
   */
  forcePlannedFailover?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rebootReplicationInstanceMessageSchema: Schema<RebootReplicationInstanceMessage> =
  s.object<RebootReplicationInstanceMessage>(
    {
      replicationInstanceArn: s.string(),
      forceFailover: s.optional(s.boolean()),
      forcePlannedFailover: s.optional(s.boolean()),
      _keysMap: {
        replicationInstanceArn: "ReplicationInstanceArn",
        forceFailover: "ForceFailover",
        forcePlannedFailover: "ForcePlannedFailover",
      },
    },
    { additionalProperties: s.json() },
  );

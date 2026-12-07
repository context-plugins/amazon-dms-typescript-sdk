import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceReplicationApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceReplicationApi,
} from "../models/xamz-target-aws-database-migration-service-replication-api.js";
import {
  xAmzTargetStartReplicationSchema,
  type XAmzTargetStartReplication,
} from "../models/xamz-target-start-replication.js";
import {
  xAmzTargetStopReplicationSchema,
  type XAmzTargetStopReplication,
} from "../models/xamz-target-stop-replication.js";
import type { Servers } from "../servers.js";

export class ReplicationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Replications
   *
   * @remarks
   * Provides details on replication progress by returning status information for one or more
   * provisioned DMS Serverless replications.
   *
   * @returns Success
   *
   * @throws {@link ReplicationApi.DescribeReplicationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplications(
    request: ReplicationApi.DescribeReplicationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationApi.DescribeReplicationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceReplicationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationApi.DescribeReplicationsError,
      },
      options,
    );
  }

  /**
   * Start Replication
   *
   * @remarks
   * For a given DMS Serverless replication configuration, DMS connects to the source endpoint and
   * collects the metadata to analyze the replication workload. Using this metadata, DMS then
   * computes and provisions the required capacity and starts replicating to the target endpoint
   * using the server resources that DMS has provisioned for the DMS Serverless replication.
   *
   * @returns Success
   *
   * @throws {@link ReplicationApi.StartReplicationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startReplication(
    request: ReplicationApi.StartReplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationApi.StartReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartReplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartReplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationApi.StartReplicationError,
      },
      options,
    );
  }

  /**
   * Stop Replication
   *
   * @remarks
   * For a given DMS Serverless replication configuration, DMS stops any and all ongoing DMS
   * Serverless replications. This command doesn't deprovision the stopped replications.
   *
   * @returns Success
   *
   * @throws {@link ReplicationApi.StopReplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopReplication(
    request: ReplicationApi.StopReplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationApi.StopReplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopReplication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopReplicationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationApi.StopReplicationError,
      },
      options,
    );
  }
}

export namespace ReplicationApi {
  export type DescribeReplicationsRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceReplicationApi;
  };

  export class DescribeReplicationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartReplicationRequest = {
    xAmzTarget: XAmzTargetStartReplication;
  };

  export class StartReplicationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartReplicationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopReplicationRequest = {
    xAmzTarget: XAmzTargetStopReplication;
  };

  export class StopReplicationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopReplicationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

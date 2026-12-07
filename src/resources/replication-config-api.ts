import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceReplicationConfigApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi,
} from "../models/xamz-target-aws-database-migration-service-replication-config-api.js";
import {
  xAmzTargetDeleteReplicationConfigSchema,
  type XAmzTargetDeleteReplicationConfig,
} from "../models/xamz-target-delete-replication-config.js";
import {
  xAmzTargetDescribeReplicationConfigsSchema,
  type XAmzTargetDescribeReplicationConfigs,
} from "../models/xamz-target-describe-replication-configs.js";
import {
  xAmzTargetModifyReplicationConfigSchema,
  type XAmzTargetModifyReplicationConfig,
} from "../models/xamz-target-modify-replication-config.js";
import type { Servers } from "../servers.js";

export class ReplicationConfigApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Replication Config
   *
   * @remarks
   * Creates a configuration that you can later provide to configure and start an DMS Serverless
   * replication. You can also provide options to validate the configuration inputs before you start
   * the replication.
   *
   * @returns Success
   *
   * @throws {@link ReplicationConfigApi.CreateReplicationConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplicationConfig(
    request: ReplicationConfigApi.CreateReplicationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationConfigApi.CreateReplicationConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateReplicationConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceReplicationConfigApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationConfigApi.CreateReplicationConfigError,
      },
      options,
    );
  }

  /**
   * Delete Replication Config
   *
   * @remarks
   * Deletes an DMS Serverless replication configuration. This effectively deprovisions any and all
   * replications that use this configuration. You can't delete the configuration for an DMS
   * Serverless replication that is ongoing. You can delete the configuration when the replication
   * is in a non-RUNNING and non-STARTING state.
   *
   * @returns Success
   *
   * @throws {@link ReplicationConfigApi.DeleteReplicationConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationConfig(
    request: ReplicationConfigApi.DeleteReplicationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationConfigApi.DeleteReplicationConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteReplicationConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteReplicationConfigSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationConfigApi.DeleteReplicationConfigError,
      },
      options,
    );
  }

  /**
   * Describe Replication Configs
   *
   * @remarks
   * Returns one or more existing DMS Serverless replication configurations as a list of structures.
   *
   * @returns Success
   *
   * @throws {@link ReplicationConfigApi.DescribeReplicationConfigsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationConfigs(
    request: ReplicationConfigApi.DescribeReplicationConfigsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationConfigApi.DescribeReplicationConfigsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationConfigs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationConfigsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationConfigApi.DescribeReplicationConfigsError,
      },
      options,
    );
  }

  /**
   * Modify Replication Config
   *
   * @remarks
   * Modifies an existing DMS Serverless replication configuration that you can use to start a
   * replication. This command includes input validation and logic to check the state of any
   * replication that uses this configuration. You can only modify a replication configuration
   * before any replication that uses it has started. As soon as you have initially started a
   * replication with a given configuiration, you can't modify that configuration, even if you stop
   * it. Other run statuses that allow you to run this command include FAILED and CREATED. A
   * provisioning state that allows you to run this command is FAILED_PROVISION.
   *
   * @returns Success
   *
   * @throws {@link ReplicationConfigApi.ModifyReplicationConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyReplicationConfig(
    request: ReplicationConfigApi.ModifyReplicationConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationConfigApi.ModifyReplicationConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyReplicationConfig"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetModifyReplicationConfigSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationConfigApi.ModifyReplicationConfigError,
      },
      options,
    );
  }
}

export namespace ReplicationConfigApi {
  export type CreateReplicationConfigRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi;
  };

  export class CreateReplicationConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteReplicationConfigRequest = {
    xAmzTarget: XAmzTargetDeleteReplicationConfig;
  };

  export class DeleteReplicationConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationConfigsRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationConfigs;
  };

  export class DescribeReplicationConfigsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationConfigsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyReplicationConfigRequest = {
    xAmzTarget: XAmzTargetModifyReplicationConfig;
  };

  export class ModifyReplicationConfigError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyReplicationConfigError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

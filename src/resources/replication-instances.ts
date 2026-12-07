import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateReplicationInstanceSchema,
  type XAmzTargetCreateReplicationInstance,
} from "../models/xamz-target-create-replication-instance.js";
import {
  xAmzTargetDeleteReplicationInstanceSchema,
  type XAmzTargetDeleteReplicationInstance,
} from "../models/xamz-target-delete-replication-instance.js";
import {
  xAmzTargetDescribeReplicationInstancesSchema,
  type XAmzTargetDescribeReplicationInstances,
} from "../models/xamz-target-describe-replication-instances.js";
import {
  xAmzTargetModifyReplicationInstanceSchema,
  type XAmzTargetModifyReplicationInstance,
} from "../models/xamz-target-modify-replication-instance.js";
import type { Servers } from "../servers.js";

export class ReplicationInstances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Replication Instance
   *
   * @remarks
   * Creates the replication instance using the specified parameters. DMS requires that your account
   * have certain roles with appropriate permissions before you can create a replication instance.
   * For information on the required roles, see Creating the IAM Roles to Use With the CLI and DMS
   * API. For information on the required permissions, see IAM Permissions Needed to Use DMS. If you
   * don't specify a version when creating a replication instance, DMS will create the instance
   * using the default engine version. For information about the default engine version, see Release
   * Notes.
   *
   * @returns Success
   *
   * @throws {@link ReplicationInstances.CreateReplicationInstance2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplicationInstance2(
    request: ReplicationInstances.CreateReplicationInstance2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationInstances.CreateReplicationInstance2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateReplicationInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateReplicationInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationInstances.CreateReplicationInstance2Error,
      },
      options,
    );
  }

  /**
   * Delete Replication Instance
   *
   * @remarks
   * Deletes the specified replication instance. You must delete any migration tasks that are
   * associated with the replication instance before you can delete it.
   *
   * @returns Success
   *
   * @throws {@link ReplicationInstances.DeleteReplicationInstance2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationInstance2(
    request: ReplicationInstances.DeleteReplicationInstance2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationInstances.DeleteReplicationInstance2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteReplicationInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteReplicationInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationInstances.DeleteReplicationInstance2Error,
      },
      options,
    );
  }

  /**
   * Describe Replication Instances
   *
   * @remarks
   * Returns information about replication instances for your account in the current region.
   *
   * @returns Success
   *
   * @throws {@link ReplicationInstances.DescribeReplicationInstances2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationInstances2(
    request: ReplicationInstances.DescribeReplicationInstances2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationInstances.DescribeReplicationInstances2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationInstancesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationInstances.DescribeReplicationInstances2Error,
      },
      options,
    );
  }

  /**
   * Modify Replication Instance
   *
   * @remarks
   * Modifies the replication instance to apply new settings. You can change one or more parameters
   * by specifying these parameters and the new values in the request. Some settings are applied
   * during the maintenance window.
   *
   * @returns Success
   *
   * @throws {@link ReplicationInstances.ModifyReplicationInstance2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyReplicationInstance2(
    request: ReplicationInstances.ModifyReplicationInstance2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationInstances.ModifyReplicationInstance2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyReplicationInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetModifyReplicationInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationInstances.ModifyReplicationInstance2Error,
      },
      options,
    );
  }
}

export namespace ReplicationInstances {
  export type CreateReplicationInstance2Request = {
    xAmzTarget: XAmzTargetCreateReplicationInstance;
  };

  export class CreateReplicationInstance2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationInstance2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteReplicationInstance2Request = {
    xAmzTarget: XAmzTargetDeleteReplicationInstance;
  };

  export class DeleteReplicationInstance2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationInstance2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationInstances2Request = {
    xAmzTarget: XAmzTargetDescribeReplicationInstances;
  };

  export class DescribeReplicationInstances2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationInstances2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyReplicationInstance2Request = {
    xAmzTarget: XAmzTargetModifyReplicationInstance;
  };

  export class ModifyReplicationInstance2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyReplicationInstance2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateReplicationTaskSchema,
  type XAmzTargetCreateReplicationTask,
} from "../models/xamz-target-create-replication-task.js";
import {
  xAmzTargetDeleteReplicationTaskSchema,
  type XAmzTargetDeleteReplicationTask,
} from "../models/xamz-target-delete-replication-task.js";
import {
  xAmzTargetDescribeReplicationTasksSchema,
  type XAmzTargetDescribeReplicationTasks,
} from "../models/xamz-target-describe-replication-tasks.js";
import {
  xAmzTargetModifyReplicationTaskSchema,
  type XAmzTargetModifyReplicationTask,
} from "../models/xamz-target-modify-replication-task.js";
import {
  xAmzTargetStartReplicationTaskSchema,
  type XAmzTargetStartReplicationTask,
} from "../models/xamz-target-start-replication-task.js";
import {
  xAmzTargetStopReplicationTaskSchema,
  type XAmzTargetStopReplicationTask,
} from "../models/xamz-target-stop-replication-task.js";
import type { Servers } from "../servers.js";

export class ReplicationTasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Replication Task
   *
   * @remarks
   * Creates a replication task using the specified parameters.
   *
   * @returns Success
   *
   * @throws {@link ReplicationTasks.CreateReplicationTask2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplicationTask2(
    request: ReplicationTasks.CreateReplicationTask2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationTasks.CreateReplicationTask2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationTasks.CreateReplicationTask2Error,
      },
      options,
    );
  }

  /**
   * Delete Replication Task
   *
   * @remarks
   * Deletes the specified replication task.
   *
   * @returns Success
   *
   * @throws {@link ReplicationTasks.DeleteReplicationTask2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationTask2(
    request: ReplicationTasks.DeleteReplicationTask2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationTasks.DeleteReplicationTask2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationTasks.DeleteReplicationTask2Error,
      },
      options,
    );
  }

  /**
   * Describe Replication Tasks
   *
   * @remarks
   * Returns information about replication tasks for your account in the current region.
   *
   * @returns Success
   *
   * @throws {@link ReplicationTasks.DescribeReplicationTasks2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationTasks2(
    request: ReplicationTasks.DescribeReplicationTasks2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationTasks.DescribeReplicationTasks2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationTasksSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationTasks.DescribeReplicationTasks2Error,
      },
      options,
    );
  }

  /**
   * Modify Replication Task
   *
   * @remarks
   * Modifies the specified replication task. You can't modify the task endpoints. The task must be
   * stopped before you can modify it. For more information about DMS tasks, see Working with
   * Migration Tasks in the Database Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link ReplicationTasks.ModifyReplicationTask2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyReplicationTask2(
    request: ReplicationTasks.ModifyReplicationTask2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationTasks.ModifyReplicationTask2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationTasks.ModifyReplicationTask2Error,
      },
      options,
    );
  }

  /**
   * Start Replication Task
   *
   * @remarks
   * Starts the replication task. For more information about DMS tasks, see Working with Migration
   * Tasks in the Database Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link ReplicationTasks.StartReplicationTask2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startReplicationTask2(
    request: ReplicationTasks.StartReplicationTask2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationTasks.StartReplicationTask2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationTasks.StartReplicationTask2Error,
      },
      options,
    );
  }

  /**
   * Stop Replication Task
   *
   * @remarks
   * Stops the replication task.
   *
   * @returns Success
   *
   * @throws {@link ReplicationTasks.StopReplicationTask2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopReplicationTask2(
    request: ReplicationTasks.StopReplicationTask2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReplicationTasks.StopReplicationTask2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReplicationTasks.StopReplicationTask2Error,
      },
      options,
    );
  }
}

export namespace ReplicationTasks {
  export type CreateReplicationTask2Request = {
    xAmzTarget: XAmzTargetCreateReplicationTask;
  };

  export class CreateReplicationTask2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationTask2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteReplicationTask2Request = {
    xAmzTarget: XAmzTargetDeleteReplicationTask;
  };

  export class DeleteReplicationTask2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationTask2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationTasks2Request = {
    xAmzTarget: XAmzTargetDescribeReplicationTasks;
  };

  export class DescribeReplicationTasks2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationTasks2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyReplicationTask2Request = {
    xAmzTarget: XAmzTargetModifyReplicationTask;
  };

  export class ModifyReplicationTask2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyReplicationTask2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartReplicationTask2Request = {
    xAmzTarget: XAmzTargetStartReplicationTask;
  };

  export class StartReplicationTask2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartReplicationTask2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopReplicationTask2Request = {
    xAmzTarget: XAmzTargetStopReplicationTask;
  };

  export class StopReplicationTask2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopReplicationTask2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

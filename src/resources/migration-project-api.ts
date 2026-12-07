import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceMigrationProjectApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi,
} from "../models/xamz-target-aws-database-migration-service-migration-project-api.js";
import {
  xAmzTargetDeleteMigrationProjectSchema,
  type XAmzTargetDeleteMigrationProject,
} from "../models/xamz-target-delete-migration-project.js";
import {
  xAmzTargetDescribeMigrationProjectsSchema,
  type XAmzTargetDescribeMigrationProjects,
} from "../models/xamz-target-describe-migration-projects.js";
import {
  xAmzTargetModifyMigrationProjectSchema,
  type XAmzTargetModifyMigrationProject,
} from "../models/xamz-target-modify-migration-project.js";
import type { Servers } from "../servers.js";

export class MigrationProjectApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Migration Project
   *
   * @remarks
   * Creates the migration project using the specified parameters. You can run this action only
   * after you create an instance profile and data providers using CreateInstanceProfile and
   * CreateDataProvider. Required permissions: dms:CreateMigrationProject. For more information, see
   * Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MigrationProjectApi.CreateMigrationProjectError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMigrationProject(
    request: MigrationProjectApi.CreateMigrationProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MigrationProjectApi.CreateMigrationProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateMigrationProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceMigrationProjectApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MigrationProjectApi.CreateMigrationProjectError,
      },
      options,
    );
  }

  /**
   * Delete Migration Project
   *
   * @remarks
   * Deletes the specified migration project. Required permissions: dms:DeleteMigrationProject. For
   * more information, see Actions, resources, and condition keys for Database Migration Service.
   * The migration project must be closed before you can delete it.
   *
   * @returns Success
   *
   * @throws {@link MigrationProjectApi.DeleteMigrationProjectError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMigrationProject(
    request: MigrationProjectApi.DeleteMigrationProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MigrationProjectApi.DeleteMigrationProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteMigrationProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteMigrationProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MigrationProjectApi.DeleteMigrationProjectError,
      },
      options,
    );
  }

  /**
   * Describe Migration Projects
   *
   * @remarks
   * Returns a paginated list of migration projects for your account in the current region. Required
   * permissions: dms:ListMigrationProjects. For more information, see Actions, resources, and
   * condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MigrationProjectApi.DescribeMigrationProjectsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMigrationProjects(
    request: MigrationProjectApi.DescribeMigrationProjectsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MigrationProjectApi.DescribeMigrationProjectsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMigrationProjects"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMigrationProjectsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MigrationProjectApi.DescribeMigrationProjectsError,
      },
      options,
    );
  }

  /**
   * Modify Migration Project
   *
   * @remarks
   * Modifies the specified migration project using the provided parameters. Required permissions:
   * dms:UpdateMigrationProject. For more information, see Actions, resources, and condition keys
   * for Database Migration Service. The migration project must be closed before you can modify it.
   *
   * @returns Success
   *
   * @throws {@link MigrationProjectApi.ModifyMigrationProjectError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyMigrationProject(
    request: MigrationProjectApi.ModifyMigrationProjectRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MigrationProjectApi.ModifyMigrationProjectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyMigrationProject"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyMigrationProjectSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MigrationProjectApi.ModifyMigrationProjectError,
      },
      options,
    );
  }
}

export namespace MigrationProjectApi {
  export type CreateMigrationProjectRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi;
  };

  export class CreateMigrationProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateMigrationProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteMigrationProjectRequest = {
    xAmzTarget: XAmzTargetDeleteMigrationProject;
  };

  export class DeleteMigrationProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMigrationProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMigrationProjectsRequest = {
    xAmzTarget: XAmzTargetDescribeMigrationProjects;
  };

  export class DescribeMigrationProjectsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMigrationProjectsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyMigrationProjectRequest = {
    xAmzTarget: XAmzTargetModifyMigrationProject;
  };

  export class ModifyMigrationProjectError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyMigrationProjectError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

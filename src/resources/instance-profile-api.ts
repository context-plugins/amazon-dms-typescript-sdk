import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceInstanceProfileApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi,
} from "../models/xamz-target-aws-database-migration-service-instance-profile-api.js";
import {
  xAmzTargetDeleteInstanceProfileSchema,
  type XAmzTargetDeleteInstanceProfile,
} from "../models/xamz-target-delete-instance-profile.js";
import {
  xAmzTargetDescribeInstanceProfilesSchema,
  type XAmzTargetDescribeInstanceProfiles,
} from "../models/xamz-target-describe-instance-profiles.js";
import {
  xAmzTargetModifyInstanceProfileSchema,
  type XAmzTargetModifyInstanceProfile,
} from "../models/xamz-target-modify-instance-profile.js";
import type { Servers } from "../servers.js";

export class InstanceProfileApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Instance Profile
   *
   * @remarks
   * Creates the instance profile using the specified parameters. Required permissions:
   * dms:CreateInstanceProfile. For more information, see Actions, resources, and condition keys for
   * Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.CreateInstanceProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInstanceProfile(
    request: InstanceProfileApi.CreateInstanceProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.CreateInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceInstanceProfileApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.CreateInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Delete Instance Profile
   *
   * @remarks
   * Deletes the specified instance profile. Required permissions: dms:DeleteInstanceProfile. For
   * more information, see Actions, resources, and condition keys for Database Migration Service.
   * All migration projects associated with the instance profile must be deleted or modified before
   * you can delete the instance profile.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.DeleteInstanceProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInstanceProfile(
    request: InstanceProfileApi.DeleteInstanceProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.DeleteInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteInstanceProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.DeleteInstanceProfileError,
      },
      options,
    );
  }

  /**
   * Describe Instance Profiles
   *
   * @remarks
   * Returns a paginated list of instance profiles for your account in the current region. Required
   * permissions: dms:ListInstanceProfiles. For more information, see Actions, resources, and
   * condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.DescribeInstanceProfilesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceProfiles(
    request: InstanceProfileApi.DescribeInstanceProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.DescribeInstanceProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeInstanceProfiles"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeInstanceProfilesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.DescribeInstanceProfilesError,
      },
      options,
    );
  }

  /**
   * Modify Instance Profile
   *
   * @remarks
   * Modifies the specified instance profile using the provided parameters. Required permissions:
   * dms:UpdateInstanceProfile. For more information, see Actions, resources, and condition keys for
   * Database Migration Service. All migration projects associated with the instance profile must be
   * deleted or modified before you can modify the instance profile.
   *
   * @returns Success
   *
   * @throws {@link InstanceProfileApi.ModifyInstanceProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyInstanceProfile(
    request: InstanceProfileApi.ModifyInstanceProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, InstanceProfileApi.ModifyInstanceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyInstanceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyInstanceProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InstanceProfileApi.ModifyInstanceProfileError,
      },
      options,
    );
  }
}

export namespace InstanceProfileApi {
  export type CreateInstanceProfileRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi;
  };

  export class CreateInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstanceProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInstanceProfileRequest = {
    xAmzTarget: XAmzTargetDeleteInstanceProfile;
  };

  export class DeleteInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeInstanceProfilesRequest = {
    xAmzTarget: XAmzTargetDescribeInstanceProfiles;
  };

  export class DescribeInstanceProfilesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceProfilesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyInstanceProfileRequest = {
    xAmzTarget: XAmzTargetModifyInstanceProfile;
  };

  export class ModifyInstanceProfileError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyInstanceProfileError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

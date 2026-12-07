import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi,
} from "../models/xamz-target-aws-database-migration-service-metadata-model-assessment-api.js";
import {
  xAmzTargetExportMetadataModelAssessmentSchema,
  type XAmzTargetExportMetadataModelAssessment,
} from "../models/xamz-target-export-metadata-model-assessment.js";
import {
  xAmzTargetStartMetadataModelAssessmentSchema,
  type XAmzTargetStartMetadataModelAssessment,
} from "../models/xamz-target-start-metadata-model-assessment.js";
import type { Servers } from "../servers.js";

export class MetadataModelAssessment {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Metadata Model Assessments
   *
   * @remarks
   * Returns a paginated list of metadata model assessment requests for a migration project,
   * initiated by StartMetadataModelAssessment. Required permissions:
   * dms:ListMetadataModelAssessments. For more information, see Actions, resources, and condition
   * keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelAssessment.DescribeMetadataModelAssessmentsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModelAssessments(
    request: MetadataModelAssessment.DescribeMetadataModelAssessmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelAssessment.DescribeMetadataModelAssessmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModelAssessments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelAssessment.DescribeMetadataModelAssessmentsError,
      },
      options,
    );
  }

  /**
   * Export Metadata Model Assessment
   *
   * @remarks
   * Saves a copy of a database migration assessment report to your Amazon S3 bucket. DMS can save
   * your assessment report as a comma-separated value (CSV) or a PDF file. Required permissions:
   * dms:ExportMetadataModelAssessment. For more information, see Actions, resources, and condition
   * keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelAssessment.ExportMetadataModelAssessmentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  exportMetadataModelAssessment(
    request: MetadataModelAssessment.ExportMetadataModelAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelAssessment.ExportMetadataModelAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ExportMetadataModelAssessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetExportMetadataModelAssessmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelAssessment.ExportMetadataModelAssessmentError,
      },
      options,
    );
  }

  /**
   * Start Metadata Model Assessment
   *
   * @remarks
   * Queues an assessment of the selected source metadata models (database objects such as tables,
   * views, and procedures) to evaluate conversion complexity to the target database format. If
   * other requests created by Start* operations are already in the migration project's queue, the
   * assessment begins after they complete. The assessment request loads metadata models that are
   * not yet in the metadata tree, but does not reload metadata models that are already present. If
   * your source database has changed since the metadata was loaded, refresh the affected metadata
   * models with StartMetadataModelImport before calling this operation. To check the status of the
   * assessment request, call DescribeMetadataModelAssessments using the returned RequestIdentifier
   * as a filter. To export the conversion assessment report after the request completes
   * successfully, call ExportMetadataModelAssessment. Required permissions:
   * dms:StartMetadataModelAssessment. For more information, see Actions, resources, and condition
   * keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelAssessment.StartMetadataModelAssessmentError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMetadataModelAssessment(
    request: MetadataModelAssessment.StartMetadataModelAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelAssessment.StartMetadataModelAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMetadataModelAssessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartMetadataModelAssessmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelAssessment.StartMetadataModelAssessmentError,
      },
      options,
    );
  }
}

export namespace MetadataModelAssessment {
  export type DescribeMetadataModelAssessmentsRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi;
  };

  export class DescribeMetadataModelAssessmentsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelAssessmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ExportMetadataModelAssessmentRequest = {
    xAmzTarget: XAmzTargetExportMetadataModelAssessment;
  };

  export class ExportMetadataModelAssessmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExportMetadataModelAssessmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMetadataModelAssessmentRequest = {
    xAmzTarget: XAmzTargetStartMetadataModelAssessment;
  };

  export class StartMetadataModelAssessmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMetadataModelAssessmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

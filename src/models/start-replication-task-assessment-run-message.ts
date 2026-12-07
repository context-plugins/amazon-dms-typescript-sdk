import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type StartReplicationTaskAssessmentRunMessage = {
  /**
   * Amazon Resource Name (ARN) of the migration task associated with the premigration assessment
   * run that you want to start.
   */
  replicationTaskArn: string;
  /**
   * ARN of the service role needed to start the assessment run. The role must allow the
   * iam:PassRole action.
   */
  serviceAccessRoleArn: string;
  /** Amazon S3 bucket where you want DMS to store the results of this assessment run. */
  resultLocationBucket: string;
  /**
   * Folder within an Amazon S3 bucket where you want DMS to store the results of this assessment
   * run.
   */
  resultLocationFolder?: string;
  /**
   * Encryption mode that you can specify to encrypt the results of this assessment run. If you
   * don't specify this request parameter, DMS stores the assessment run results without encryption.
   * You can specify one of the options following: "SSE_S3" – The server-side encryption provided as
   * a default by Amazon S3. "SSE_KMS" – Key Management Service (KMS) encryption. This encryption
   * can use either a custom KMS encryption key that you specify or the default KMS encryption key
   * that DMS provides.
   */
  resultEncryptionMode?: string;
  /**
   * ARN of a custom KMS encryption key that you specify when you set ResultEncryptionMode to
   * "SSE_KMS".
   */
  resultKmsKeyArn?: string;
  /** Unique name to identify the assessment run. */
  assessmentRunName: string;
  /**
   * Space-separated list of names for specific individual assessments that you want to include.
   * These names come from the default list of individual assessments that DMS supports for the
   * associated migration task. This task is specified by ReplicationTaskArn. You can't set a value
   * for IncludeOnly if you also set a value for Exclude in the API operation. To identify the names
   * of the default individual assessments that DMS supports for the associated migration task, run
   * the DescribeApplicableIndividualAssessments operation using its own ReplicationTaskArn request
   * parameter.
   */
  includeOnly?: string[];
  /**
   * Space-separated list of names for specific individual assessments that you want to exclude.
   * These names come from the default list of individual assessments that DMS supports for the
   * associated migration task. This task is specified by ReplicationTaskArn. You can't set a value
   * for Exclude if you also set a value for IncludeOnly in the API operation. To identify the names
   * of the default individual assessments that DMS supports for the associated migration task, run
   * the DescribeApplicableIndividualAssessments operation using its own ReplicationTaskArn request
   * parameter.
   */
  exclude?: string[];
  /** One or more tags to be assigned to the premigration assessment run that you want to start. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationTaskAssessmentRunMessageSchema: Schema<StartReplicationTaskAssessmentRunMessage> =
  s.object<StartReplicationTaskAssessmentRunMessage>(
    {
      replicationTaskArn: s.string(),
      serviceAccessRoleArn: s.string(),
      resultLocationBucket: s.string(),
      resultLocationFolder: s.optional(s.string()),
      resultEncryptionMode: s.optional(s.string()),
      resultKmsKeyArn: s.optional(s.string()),
      assessmentRunName: s.string(),
      includeOnly: s.optional(s.array(s.string())),
      exclude: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
        serviceAccessRoleArn: "ServiceAccessRoleArn",
        resultLocationBucket: "ResultLocationBucket",
        resultLocationFolder: "ResultLocationFolder",
        resultEncryptionMode: "ResultEncryptionMode",
        resultKmsKeyArn: "ResultKmsKeyArn",
        assessmentRunName: "AssessmentRunName",
        includeOnly: "IncludeOnly",
        exclude: "Exclude",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );

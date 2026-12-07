import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProviderDescriptorSchema, type DataProviderDescriptor } from "./data-provider-descriptor.js";
import { scApplicationAttributesSchema, type ScApplicationAttributes } from "./sc-application-attributes.js";

export type MigrationProject = {
  /** The name of the migration project. */
  migrationProjectName?: string;
  /** The ARN string that uniquely identifies the migration project. */
  migrationProjectArn?: string;
  /** The time when the migration project was created. */
  migrationProjectCreationTime?: Date;
  /**
   * Information about the source data provider, including the name or ARN, and Secrets Manager
   * parameters.
   */
  sourceDataProviderDescriptors?: DataProviderDescriptor[];
  /**
   * Information about the target data provider, including the name or ARN, and Secrets Manager
   * parameters.
   */
  targetDataProviderDescriptors?: DataProviderDescriptor[];
  /** The Amazon Resource Name (ARN) of the instance profile for your migration project. */
  instanceProfileArn?: string;
  /** The name of the associated instance profile. */
  instanceProfileName?: string;
  /**
   * The transformation rules for the migration project in JSON format. Transformation rules let you
   * customize how DMS Schema Conversion converts your source database objects, including renaming,
   * adding prefixes or suffixes, and changing data types. For the transformation rule format and
   * examples, see Transformation rules in DMS Schema Conversion. Homogeneous data migrations do not
   * support transformation rules.
   */
  transformationRules?: string;
  /** A user-friendly description of the migration project. */
  description?: string;
  schemaConversionApplicationAttributes?: ScApplicationAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const migrationProjectSchema: Schema<MigrationProject> = s.object<MigrationProject>(
  {
    migrationProjectName: s.optional(s.string()),
    migrationProjectArn: s.optional(s.string()),
    migrationProjectCreationTime: s.optional(s.dateTime()),
    sourceDataProviderDescriptors: s.optional(s.array(s.lazy(() => dataProviderDescriptorSchema))),
    targetDataProviderDescriptors: s.optional(s.array(s.lazy(() => dataProviderDescriptorSchema))),
    instanceProfileArn: s.optional(s.string()),
    instanceProfileName: s.optional(s.string()),
    transformationRules: s.optional(s.string()),
    description: s.optional(s.string()),
    schemaConversionApplicationAttributes: s.optional(s.lazy(() => scApplicationAttributesSchema)),
    _keysMap: {
      migrationProjectName: "MigrationProjectName",
      migrationProjectArn: "MigrationProjectArn",
      migrationProjectCreationTime: "MigrationProjectCreationTime",
      sourceDataProviderDescriptors: "SourceDataProviderDescriptors",
      targetDataProviderDescriptors: "TargetDataProviderDescriptors",
      instanceProfileArn: "InstanceProfileArn",
      instanceProfileName: "InstanceProfileName",
      transformationRules: "TransformationRules",
      description: "Description",
      schemaConversionApplicationAttributes: "SchemaConversionApplicationAttributes",
    },
  },
  { additionalProperties: s.json() },
);

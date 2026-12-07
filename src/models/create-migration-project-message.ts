import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataProviderDescriptorDefinitionSchema,
  type DataProviderDescriptorDefinition,
} from "./data-provider-descriptor-definition.js";
import { scApplicationAttributesSchema, type ScApplicationAttributes } from "./sc-application-attributes.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateMigrationProjectMessage = {
  /** A user-friendly name for the migration project. */
  migrationProjectName?: string;
  /**
   * Information about the source data provider, including the name, ARN, and Secrets Manager
   * parameters.
   */
  sourceDataProviderDescriptors: DataProviderDescriptorDefinition[];
  /**
   * Information about the target data provider, including the name, ARN, and Amazon Web Services
   * Secrets Manager parameters.
   */
  targetDataProviderDescriptors: DataProviderDescriptorDefinition[];
  /**
   * The identifier of the associated instance profile. Identifiers must begin with a letter and
   * must contain only ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain
   * two consecutive hyphens.
   */
  instanceProfileIdentifier: string;
  /**
   * A JSON string that specifies the transformation rules for the migration project. Transformation
   * rules let you customize how DMS Schema Conversion converts your source database objects,
   * including renaming, adding prefixes or suffixes, and changing data types. For the
   * transformation rule format and examples, see Transformation rules in DMS Schema Conversion.
   * Homogeneous data migrations do not support transformation rules.
   */
  transformationRules?: string;
  /** A user-friendly description of the migration project. */
  description?: string;
  /** One or more tags to be assigned to the migration project. */
  tags?: Tag[];
  schemaConversionApplicationAttributes?: ScApplicationAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMigrationProjectMessageSchema: Schema<CreateMigrationProjectMessage> =
  s.object<CreateMigrationProjectMessage>(
    {
      migrationProjectName: s.optional(s.string()),
      sourceDataProviderDescriptors: s.array(s.lazy(() => dataProviderDescriptorDefinitionSchema)),
      targetDataProviderDescriptors: s.array(s.lazy(() => dataProviderDescriptorDefinitionSchema)),
      instanceProfileIdentifier: s.string(),
      transformationRules: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      schemaConversionApplicationAttributes: s.optional(s.lazy(() => scApplicationAttributesSchema)),
      _keysMap: {
        migrationProjectName: "MigrationProjectName",
        sourceDataProviderDescriptors: "SourceDataProviderDescriptors",
        targetDataProviderDescriptors: "TargetDataProviderDescriptors",
        instanceProfileIdentifier: "InstanceProfileIdentifier",
        transformationRules: "TransformationRules",
        description: "Description",
        tags: "Tags",
        schemaConversionApplicationAttributes: "SchemaConversionApplicationAttributes",
      },
    },
    { additionalProperties: s.json() },
  );

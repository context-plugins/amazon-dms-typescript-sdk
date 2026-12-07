import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataProviderDescriptorDefinitionSchema,
  type DataProviderDescriptorDefinition,
} from "./data-provider-descriptor-definition.js";
import { scApplicationAttributesSchema, type ScApplicationAttributes } from "./sc-application-attributes.js";

export type ModifyMigrationProjectMessage = {
  /**
   * The identifier of the migration project. Identifiers must begin with a letter and must contain
   * only ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two
   * consecutive hyphens.
   */
  migrationProjectIdentifier: string;
  /** A user-friendly name for the migration project. */
  migrationProjectName?: string;
  /**
   * Information about the source data provider, including the name, ARN, and Amazon Web Services
   * Secrets Manager parameters.
   */
  sourceDataProviderDescriptors?: DataProviderDescriptorDefinition[];
  /**
   * Information about the target data provider, including the name, ARN, and Amazon Web Services
   * Secrets Manager parameters.
   */
  targetDataProviderDescriptors?: DataProviderDescriptorDefinition[];
  /** The name or Amazon Resource Name (ARN) for the instance profile. */
  instanceProfileIdentifier?: string;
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
  schemaConversionApplicationAttributes?: ScApplicationAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyMigrationProjectMessageSchema: Schema<ModifyMigrationProjectMessage> =
  s.object<ModifyMigrationProjectMessage>(
    {
      migrationProjectIdentifier: s.string(),
      migrationProjectName: s.optional(s.string()),
      sourceDataProviderDescriptors: s.optional(
        s.array(s.lazy(() => dataProviderDescriptorDefinitionSchema)),
      ),
      targetDataProviderDescriptors: s.optional(
        s.array(s.lazy(() => dataProviderDescriptorDefinitionSchema)),
      ),
      instanceProfileIdentifier: s.optional(s.string()),
      transformationRules: s.optional(s.string()),
      description: s.optional(s.string()),
      schemaConversionApplicationAttributes: s.optional(s.lazy(() => scApplicationAttributesSchema)),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        migrationProjectName: "MigrationProjectName",
        sourceDataProviderDescriptors: "SourceDataProviderDescriptors",
        targetDataProviderDescriptors: "TargetDataProviderDescriptors",
        instanceProfileIdentifier: "InstanceProfileIdentifier",
        transformationRules: "TransformationRules",
        description: "Description",
        schemaConversionApplicationAttributes: "SchemaConversionApplicationAttributes",
      },
    },
    { additionalProperties: s.json() },
  );

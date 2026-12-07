import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataModelReferenceSchema, type MetadataModelReference } from "./metadata-model-reference.js";

export type DescribeMetadataModelResponse = {
  /** The name of the metadata model. */
  metadataModelName?: string;
  /** The type of the metadata model. */
  metadataModelType?: string;
  /**
   * A list of counterpart metadata models in the target. This field is populated only when Origin
   * is SOURCE and after the object has been converted by DMS Schema Conversion.
   */
  targetMetadataModels?: MetadataModelReference[];
  /**
   * The SQL text of the metadata model. This field might not be populated for some metadata models.
   */
  definition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetadataModelResponseSchema: Schema<DescribeMetadataModelResponse> =
  s.object<DescribeMetadataModelResponse>(
    {
      metadataModelName: s.optional(s.string()),
      metadataModelType: s.optional(s.string()),
      targetMetadataModels: s.optional(s.array(s.lazy(() => metadataModelReferenceSchema))),
      definition: s.optional(s.string()),
      _keysMap: {
        metadataModelName: "MetadataModelName",
        metadataModelType: "MetadataModelType",
        targetMetadataModels: "TargetMetadataModels",
        definition: "Definition",
      },
    },
    { additionalProperties: s.json() },
  );

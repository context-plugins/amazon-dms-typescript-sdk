import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataModelReferenceSchema, type MetadataModelReference } from "./metadata-model-reference.js";

export type DescribeMetadataModelChildrenResponse = {
  /**
   * Specifies the unique pagination token that makes it possible to display the next page of
   * metadata model children. If a marker is returned, there are more metadata model children
   * available.
   */
  marker?: string;
  /** A list of child metadata models. */
  metadataModelChildren?: MetadataModelReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetadataModelChildrenResponseSchema: Schema<DescribeMetadataModelChildrenResponse> =
  s.object<DescribeMetadataModelChildrenResponse>(
    {
      marker: s.optional(s.string()),
      metadataModelChildren: s.optional(s.array(s.lazy(() => metadataModelReferenceSchema))),
      _keysMap: {
        marker: "Marker",
        metadataModelChildren: "MetadataModelChildren",
      },
    },
    { additionalProperties: s.json() },
  );

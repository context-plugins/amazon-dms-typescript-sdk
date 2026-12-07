import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type AddTagsToResourceMessage = {
  /**
   * Identifies the DMS resource to which tags should be added. The value for this parameter is an
   * Amazon Resource Name (ARN). For DMS, you can tag a replication instance, an endpoint, or a
   * replication task.
   */
  resourceArn: string;
  /** One or more tags to be assigned to the resource. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addTagsToResourceMessageSchema: Schema<AddTagsToResourceMessage> =
  s.object<AddTagsToResourceMessage>(
    {
      resourceArn: s.string(),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        resourceArn: "ResourceArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );

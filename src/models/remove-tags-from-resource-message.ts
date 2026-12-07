import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTagsFromResourceMessage = {
  /**
   * An DMS resource from which you want to remove tag(s). The value for this parameter is an Amazon
   * Resource Name (ARN).
   */
  resourceArn: string;
  /** The tag key (name) of the tag to be removed. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTagsFromResourceMessageSchema: Schema<RemoveTagsFromResourceMessage> =
  s.object<RemoveTagsFromResourceMessage>(
    {
      resourceArn: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );

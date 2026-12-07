import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceMessage = {
  /**
   * The Amazon Resource Name (ARN) string that uniquely identifies the DMS resource to list tags
   * for. This returns a list of keys (names of tags) created for the resource and their associated
   * tag values.
   */
  resourceArn?: string;
  /**
   * List of ARNs that identify multiple DMS resources that you want to list tags for. This returns
   * a list of keys (tag names) and their associated tag values. It also returns each tag's
   * associated ResourceArn value, which is the ARN of the resource for which each listed tag is
   * created.
   */
  resourceArnList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceMessageSchema: Schema<ListTagsForResourceMessage> =
  s.object<ListTagsForResourceMessage>(
    {
      resourceArn: s.optional(s.string()),
      resourceArnList: s.optional(s.array(s.string())),
      _keysMap: {
        resourceArn: "ResourceArn",
        resourceArnList: "ResourceArnList",
      },
    },
    { additionalProperties: s.json() },
  );

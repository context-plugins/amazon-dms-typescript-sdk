import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventCategoryGroupSchema, type EventCategoryGroup } from "./event-category-group.js";

export type DescribeEventCategoriesResponse = {
  /** A list of event categories. */
  eventCategoryGroupList?: EventCategoryGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventCategoriesResponseSchema: Schema<DescribeEventCategoriesResponse> =
  s.object<DescribeEventCategoriesResponse>(
    {
      eventCategoryGroupList: s.optional(s.array(s.lazy(() => eventCategoryGroupSchema))),
      _keysMap: {
        eventCategoryGroupList: "EventCategoryGroupList",
      },
    },
    { additionalProperties: s.json() },
  );

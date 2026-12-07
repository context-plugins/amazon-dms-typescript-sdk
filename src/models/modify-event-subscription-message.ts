import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyEventSubscriptionMessage = {
  /** The name of the DMS event notification subscription to be modified. */
  subscriptionName: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon SNS topic created for event notification. The ARN
   * is created by Amazon SNS when you create a topic and subscribe to it.
   */
  snsTopicArn?: string;
  /**
   * The type of DMS resource that generates the events you want to subscribe to. Valid values:
   * replication-instance | replication-task
   */
  sourceType?: string;
  /**
   * A list of event categories for a source type that you want to subscribe to. Use the
   * DescribeEventCategories action to see a list of event categories.
   */
  eventCategories?: string[];
  /** A Boolean value; set to true to activate the subscription. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyEventSubscriptionMessageSchema: Schema<ModifyEventSubscriptionMessage> =
  s.object<ModifyEventSubscriptionMessage>(
    {
      subscriptionName: s.string(),
      snsTopicArn: s.optional(s.string()),
      sourceType: s.optional(s.string()),
      eventCategories: s.optional(s.array(s.string())),
      enabled: s.optional(s.boolean()),
      _keysMap: {
        subscriptionName: "SubscriptionName",
        snsTopicArn: "SnsTopicArn",
        sourceType: "SourceType",
        eventCategories: "EventCategories",
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventSubscription = {
  /**
   * The Amazon Web Services customer account associated with the DMS event notification
   * subscription.
   */
  customerAwsId?: string;
  /** The DMS event notification subscription Id. */
  custSubscriptionId?: string;
  /** The topic ARN of the DMS event notification subscription. */
  snsTopicArn?: string;
  /**
   * The status of the DMS event notification subscription. Constraints: Can be one of the
   * following: creating | modifying | deleting | active | no-permission | topic-not-exist The
   * status "no-permission" indicates that DMS no longer has permission to post to the SNS topic.
   * The status "topic-not-exist" indicates that the topic was deleted after the subscription was
   * created.
   */
  status?: string;
  /** The time the DMS event notification subscription was created. */
  subscriptionCreationTime?: string;
  /**
   * The type of DMS resource that generates events. Valid values: replication-instance |
   * replication-server | security-group | replication-task
   */
  sourceType?: string;
  /** A list of source Ids for the event subscription. */
  sourceIdsList?: string[];
  /** A lists of event categories. */
  eventCategoriesList?: string[];
  /** Boolean value that indicates if the event subscription is enabled. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSubscriptionSchema: Schema<EventSubscription> = s.object<EventSubscription>(
  {
    customerAwsId: s.optional(s.string()),
    custSubscriptionId: s.optional(s.string()),
    snsTopicArn: s.optional(s.string()),
    status: s.optional(s.string()),
    subscriptionCreationTime: s.optional(s.string()),
    sourceType: s.optional(s.string()),
    sourceIdsList: s.optional(s.array(s.string())),
    eventCategoriesList: s.optional(s.array(s.string())),
    enabled: s.optional(s.boolean()),
    _keysMap: {
      customerAwsId: "CustomerAwsId",
      custSubscriptionId: "CustSubscriptionId",
      snsTopicArn: "SnsTopicArn",
      status: "Status",
      subscriptionCreationTime: "SubscriptionCreationTime",
      sourceType: "SourceType",
      sourceIdsList: "SourceIdsList",
      eventCategoriesList: "EventCategoriesList",
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);

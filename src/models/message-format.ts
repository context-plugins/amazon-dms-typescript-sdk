import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The output format for the records created on the endpoint. The message format is JSON (default)
 * or JSON_UNFORMATTED (a single line with no tab).
 */
export const MessageFormat = {
  Json: "json",
  JsonUnformatted: "json-unformatted",
} as const;
export type MessageFormat = (typeof MessageFormat)[keyof typeof MessageFormat] | (string & {});

export const messageFormatSchema: EnumSchema<MessageFormat> = s.enumOf<MessageFormat>(MessageFormat);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies either document or table mode. Default value is "none". Specify "none" to use document
 * mode. Specify "one" to use table mode.
 */
export const NestingLevel = {
  None: "none",
  One: "one",
} as const;
export type NestingLevel = (typeof NestingLevel)[keyof typeof NestingLevel] | (string & {});

export const nestingLevelSchema: EnumSchema<NestingLevel> = s.enumOf<NestingLevel>(NestingLevel);

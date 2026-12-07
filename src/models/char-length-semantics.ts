import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the length of a character column is in bytes or in characters. To indicate that
 * the character column length is in characters, set this attribute to CHAR. Otherwise, the
 * character column length is in bytes. Example: charLengthSemantics=CHAR;
 */
export const CharLengthSemantics = {
  Default: "default",
  Char: "char",
  Byte: "byte",
} as const;
export type CharLengthSemantics =
  | (typeof CharLengthSemantics)[keyof typeof CharLengthSemantics]
  | (string & {});

export const charLengthSemanticsSchema: EnumSchema<CharLengthSemantics> =
  s.enumOf<CharLengthSemantics>(CharLengthSemantics);

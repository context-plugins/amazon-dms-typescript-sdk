import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of endpoint. Valid values are source and target. */
export const Type = {
  String: "string",
  Boolean: "boolean",
  Integer: "integer",
  Enum: "enum",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);

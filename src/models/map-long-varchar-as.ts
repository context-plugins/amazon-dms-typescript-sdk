import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets what datatype to map LONG values as. The default value is wstring. */
export const MapLongVarcharAs = {
  Wstring: "wstring",
  Clob: "clob",
  Nclob: "nclob",
} as const;
export type MapLongVarcharAs = (typeof MapLongVarcharAs)[keyof typeof MapLongVarcharAs] | (string & {});

export const mapLongVarcharAsSchema: EnumSchema<MapLongVarcharAs> =
  s.enumOf<MapLongVarcharAs>(MapLongVarcharAs);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type EndpointSetting = {
  /** The name that you want to give the endpoint settings. */
  name?: string;
  /** The type of endpoint. Valid values are source and target. */
  type?: Type;
  /** Enumerated values to use for this endpoint. */
  enumValues?: string[];
  /** A value that marks this endpoint setting as sensitive. */
  sensitive?: boolean;
  /** The unit of measure for this endpoint setting. */
  units?: string;
  /** The relevance or validity of an endpoint setting for an engine name and its endpoint type. */
  applicability?: string;
  /** The minimum value of an endpoint setting that is of type int. */
  intValueMin?: number;
  /** The maximum value of an endpoint setting that is of type int. */
  intValueMax?: number;
  /**
   * The default value of the endpoint setting if no value is specified using CreateEndpoint or
   * ModifyEndpoint.
   */
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSettingSchema: Schema<EndpointSetting> = s.object<EndpointSetting>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSchema)),
    enumValues: s.optional(s.array(s.string())),
    sensitive: s.optional(s.boolean()),
    units: s.optional(s.string()),
    applicability: s.optional(s.string()),
    intValueMin: s.optional(s.int()),
    intValueMax: s.optional(s.int()),
    defaultValue: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      type: "Type",
      enumValues: "EnumValues",
      sensitive: "Sensitive",
      units: "Units",
      applicability: "Applicability",
      intValueMin: "IntValueMin",
      intValueMax: "IntValueMax",
      defaultValue: "DefaultValue",
    },
  },
  { additionalProperties: s.json() },
);

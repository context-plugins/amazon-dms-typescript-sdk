import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInstanceProfileMessage = {
  /** The identifier of the instance profile to delete. */
  instanceProfileIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstanceProfileMessageSchema: Schema<DeleteInstanceProfileMessage> =
  s.object<DeleteInstanceProfileMessage>(
    {
      instanceProfileIdentifier: s.string(),
      _keysMap: {
        instanceProfileIdentifier: "InstanceProfileIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );

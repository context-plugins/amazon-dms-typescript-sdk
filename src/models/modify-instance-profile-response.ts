import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";

export type ModifyInstanceProfileResponse = {
  instanceProfile?: InstanceProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceProfileResponseSchema: Schema<ModifyInstanceProfileResponse> =
  s.object<ModifyInstanceProfileResponse>(
    {
      instanceProfile: s.optional(s.lazy(() => instanceProfileSchema)),
      _keysMap: {
        instanceProfile: "InstanceProfile",
      },
    },
    { additionalProperties: s.json() },
  );

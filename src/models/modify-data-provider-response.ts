import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProviderSchema, type DataProvider } from "./data-provider.js";

export type ModifyDataProviderResponse = {
  dataProvider?: DataProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDataProviderResponseSchema: Schema<ModifyDataProviderResponse> =
  s.object<ModifyDataProviderResponse>(
    {
      dataProvider: s.optional(s.lazy(() => dataProviderSchema)),
      _keysMap: {
        dataProvider: "DataProvider",
      },
    },
    { additionalProperties: s.json() },
  );

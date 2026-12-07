import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProviderSchema, type DataProvider } from "./data-provider.js";

export type DeleteDataProviderResponse = {
  dataProvider?: DataProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataProviderResponseSchema: Schema<DeleteDataProviderResponse> =
  s.object<DeleteDataProviderResponse>(
    {
      dataProvider: s.optional(s.lazy(() => dataProviderSchema)),
      _keysMap: {
        dataProvider: "DataProvider",
      },
    },
    { additionalProperties: s.json() },
  );

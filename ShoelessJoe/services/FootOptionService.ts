import { apiGetAllActiveAsync } from "@/helpers/ServiceHelper";
import { FootOptionModel } from "@/models/FootOptionModel";
import { BaseParameters } from "@/models/parameters/BaseParameters";

const table = "FootOptions";

export function getActiveFootOptionsAsync(params?: BaseParameters) {
  return apiGetAllActiveAsync<FootOptionModel[], BaseParameters>(table, params);
}

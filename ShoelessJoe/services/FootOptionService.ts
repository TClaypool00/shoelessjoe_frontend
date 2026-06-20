import { apiGetAllActiveAsync } from "@/helpers/ServiceHelper";
import { FootOptionModel } from "@/models/FootOptionModel";
import { BaseParameters } from "@/models/parameters/BaseParameters";

const table = "footoptions";

export function getActiveFootOptionsAsync(params?: BaseParameters) {
  return apiGetAllActiveAsync<FootOptionModel[], BaseParameters>(table, params);
}

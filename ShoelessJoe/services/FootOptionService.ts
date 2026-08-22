import { apiGetAllActiveAsync } from "@/helpers/ServiceHelper";
import { BaseParameters } from "@/models/parameters/BaseParameters";
import { FootOptionViewModelAndPages } from "@/models/withIndexes/FootOptionViewModelAndPages";

const table = "footoptions";

export const getActiveFootOptionsAsync = (params?: BaseParameters) => {
  return apiGetAllActiveAsync<FootOptionViewModelAndPages, BaseParameters>(
    table,
    params,
  );
};

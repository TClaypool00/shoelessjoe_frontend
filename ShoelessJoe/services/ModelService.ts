import {
  apiGetAllActiveAsync,
  apiPostCreateAsync,
  apiPutUpdateAsync,
} from "@/helpers/ServiceHelper";
import { ModelModel } from "@/models/ModelModel";
import { ModelParameters } from "@/models/parameters/ModelParameters";
import { ModelViewModelAndPages } from "@/models/withIndexes/ModelViewModelAndPages";
const table = "models";

export function getActiveModelsAsync(params: ModelParameters) {
  return apiGetAllActiveAsync<ModelViewModelAndPages, ModelParameters>(
    table,
    params,
  );
}

export function createModelAsync(params: ModelModel) {
  return apiPostCreateAsync<ModelModel, ModelModel>(table, params);
}

export function updateModelAsync(id: number, params: ModelModel) {
  return apiPutUpdateAsync<ModelModel, ModelModel>(table, id, params);
}

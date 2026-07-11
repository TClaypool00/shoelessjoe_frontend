import {
  apiGetAllActiveAsync,
  apiPostCreateAsync,
  apiPutUpdateAsync,
} from "@/helpers/ServiceHelper";
import { ManufacturerModel } from "@/models/ManufactureModel";
import { BaseParameters } from "@/models/parameters/BaseParameters";
import { ManufacturerModelAndPages } from "@/models/withIndexes/ManufactureModelAndPages";

const table: string = "manufacturers";

export function getActiveManufacturersAsync(
  params?: BaseParameters,
): Promise<ManufacturerModelAndPages> {
  return apiGetAllActiveAsync<ManufacturerModelAndPages, BaseParameters>(
    table,
    params,
  );
}

export async function createManufacturerAsync(params: ManufacturerModel) {
  return apiPostCreateAsync<ManufacturerModel, ManufacturerModel>(
    table,
    params,
  );
}

export async function updateManufacturerAsync(
  id: number,
  params: ManufacturerModel,
) {
  return apiPutUpdateAsync<ManufacturerModel, ManufacturerModel>(
    table,
    id,
    params,
  );
}

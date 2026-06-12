import {
  apiGetAllActiveAsync,
  apiPostCreateAsync,
  apiPutUpdateAsync,
} from "@/helpers/ServiceHelper";
import { ManufacturerModel } from "@/models/ManufactureModel";
import { BaseParameters } from "@/models/parameters/BaseParameters";

const table: string = "manufacturers";

export function getActiveManufacturersAsync(
  params?: BaseParameters,
): Promise<ManufacturerModel[]> {
  return apiGetAllActiveAsync<ManufacturerModel[], BaseParameters>(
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

import { apiGetAllAsync } from "@/helpers/ServiceHelper";
import { ManufacturerModel } from "@/models/ManufactureModel";
import { BaseParameters } from "@/models/parameters/BaseParameters";
import { AxiosError } from "axios";

export async function getActiveManufacturersAsync(
  params?: BaseParameters,
): Promise<ManufacturerModel[] | AxiosError> {
  return apiGetAllAsync<ManufacturerModel[], BaseParameters>(
    "manufacturers/active",
    params,
  );
}

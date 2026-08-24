import {
  apiGetAllAsync,
  apiGetSingleAsync,
  apiPostCreateAsync,
} from "@/helpers/ServiceHelper";
import { PurchaseParameter } from "@/models/parameters/PurchaseParameter";
import { PurchaseModel } from "@/models/PurchaseModel";
import { PurchaseViewModelAndPages } from "@/models/withIndexes/PurchaseViewModelAndPages";

const table = "purchases";

export const createPurchaseAsync = (
  body: PurchaseModel,
): Promise<PurchaseModel> => {
  return apiPostCreateAsync<PurchaseModel, PurchaseModel>(table, body);
};

export const getAllPurchasesAsync = (params?: PurchaseParameter) => {
  return apiGetAllAsync<PurchaseViewModelAndPages, PurchaseParameter>(
    table,
    params,
  );
};

export const getSingleAsync = (id: number) => {
  return apiGetSingleAsync<PurchaseModel, undefined>(table, id);
};

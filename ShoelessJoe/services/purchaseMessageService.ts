import {
  apiDeleteByIdAsync,
  apiGetAllAsync,
  apiPostCreateAsync,
  apiPutUpdateAsync,
} from "@/helpers/ServiceHelper";
import { PurchaseMessage } from "@/models/PurchaseMessage";
import { PurchaseMessageParameters } from "@/models/parameters/PurchaseMessageParameters";
import { PurchaseMessageViewModelAndPages } from "@/models/withIndexes/PurchaseMessageViewModelAndPages";

const table = "PurchaseMessages";

export const getAllPurchaseMessages = (params?: PurchaseMessageParameters) => {
  return apiGetAllAsync<
    PurchaseMessageViewModelAndPages,
    PurchaseMessageParameters
  >(table, params);
};

export const createPurchaseMessageAsync = (data: FormData) => {
  return apiPostCreateAsync<PurchaseMessage, FormData>(table, data, true);
};

export const updatePurchaseMessage = (id: number, data: FormData) => {
  return apiPutUpdateAsync<PurchaseMessage, FormData>(table, id, data, true);
};

export const deletePurchaseMessage = (id: number) => {
  return apiDeleteByIdAsync<string>(table, id);
};

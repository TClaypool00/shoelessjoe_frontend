import { apiPostCreateAsync } from "@/helpers/ServiceHelper";
import { PurchaseModel } from "@/models/PurchaseModel";

const table = "purchases";

export const createPurchaseAsync = (
  body: PurchaseModel,
): Promise<PurchaseModel> => {
  return apiPostCreateAsync<PurchaseModel, PurchaseModel>(table, body);
};

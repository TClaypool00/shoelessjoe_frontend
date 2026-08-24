import { apiPutAsync } from "@/helpers/ServiceHelper";
import { InPurchaseModel } from "@/models/InPurchaseModel";

const table = "purchaseShoes";

export const updateInPurchase = (id: number, body: InPurchaseModel) => {
  return apiPutAsync<string, InPurchaseModel>(
    `${table}/${id}/InPurchase`,
    body,
  );
};

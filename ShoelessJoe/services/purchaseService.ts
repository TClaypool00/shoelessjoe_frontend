import { apiPostCreateAsync } from "@/helpers/ServiceHelper";
import { PurchaseModel } from "@/models/PurchaseModel";

const table = "purchases";

export async function createPurchaseAsync(
  body: PurchaseModel,
): Promise<PurchaseModel> {
  return apiPostCreateAsync<PurchaseModel, PurchaseModel>(table, body);
}

import { BaseParameters } from "./BaseParameters";

export interface PurchaseMessageParameters extends BaseParameters {
  senderId?: number;
  purchaseId?: number;
}

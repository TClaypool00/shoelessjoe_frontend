import { BaseParameters } from "./BaseParameters";

export interface PurchaseParameter extends BaseParameters {
  buyerId?: number;
  seller?: number;
  shoeCollectionId?: number;
  datePurchased?: Date;
  purchased?: boolean;
}

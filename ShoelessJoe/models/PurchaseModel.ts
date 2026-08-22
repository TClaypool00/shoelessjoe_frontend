import { BaseModel } from "./BaseModel";
import { MessageModel } from "./MessageModel";
import { PurchaseMessage } from "./PurchaseMessage";
import { PurchaseShoeModel } from "./PurchaseShoeModel";

export interface PurchaseModel extends BaseModel, MessageModel {
  purchaseId?: number;
  buyerId?: number;
  buyerDisplayName?: string;
  sellerId?: number;
  sellerDisplayName?: string;
  nickname?: string;
  datePurchased?: Date;
  purchaseShoes?: PurchaseShoeModel[];
  purchaseMessages?: PurchaseMessage[];
}

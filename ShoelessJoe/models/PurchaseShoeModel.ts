import { BaseModel } from "./BaseModel";
import { MessageModel } from "./MessageModel";

export interface PurchaseShoeModel extends BaseModel, MessageModel {
  purchaseShoeId?: number;
  nickName?: string;
  purchaseId?: number;
  shoeId?: number;
  selected?: boolean;
  inPurchase?: boolean;
}

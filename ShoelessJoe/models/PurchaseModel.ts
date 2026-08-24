import { BaseModel } from "./BaseModel";
import { FileModel } from "./FileModel";
import { MessageModel } from "./MessageModel";
import { PurchaseMessage } from "./PurchaseMessage";
import { PurchaseShoeModel } from "./PurchaseShoeModel";

export interface PurchaseModel extends BaseModel, MessageModel {
  purchaseId?: number;
  buyerId?: number;
  buyerDisplayName?: string;
  sellerId?: number;
  sellerDisplayName?: string;
  nickName?: string;
  datePurchased?: Date;
  isSeller?: boolean;
  purchaseShoes?: PurchaseShoeModel[];
  purchaseMessages?: PurchaseMessage[];
  files?: FileModel[];
}

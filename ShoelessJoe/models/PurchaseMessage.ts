import { BaseModel } from "./BaseModel";
import { FileModel } from "./FileModel";

export interface PurchaseMessage extends BaseModel {
  purchaseMessageId?: number;
  text?: string;
  purchaseId?: number;
  senderId?: number;
  senderDisplayName?: string;

  files?: FileModel[];
}

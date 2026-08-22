import { FileModel } from "./FileModel";

export interface PurchaseMessage {
  purchaseMessageId?: number;
  text?: string;
  purchaseId?: number;
  senderId?: number;
  senderDisplayName?: string;

  files?: FileModel[];
}

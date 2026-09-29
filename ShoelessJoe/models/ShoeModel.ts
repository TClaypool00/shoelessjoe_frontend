import { BaseModel } from "./BaseModel";
import { MessageModel } from "./MessageModel";

interface ShoeModel extends BaseModel, MessageModel {
  readonly shoeId?: number;
  readonly size?: number | string;
  readonly nickName?: string;
  readonly footOptionId?: number;
  readonly foodOptionName?: string;
  readonly shoeCollectionId?: number;
  readonly shoeCollectionName?: string;
}

export type { ShoeModel };


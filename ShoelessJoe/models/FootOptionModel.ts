import { BaseModel } from "./BaseModel";
import { MessageModel } from "./MessageModel";

interface FootOptionModel extends BaseModel, MessageModel {
  footOptionId?: number;
  name?: string;
}

export type { FootOptionModel };


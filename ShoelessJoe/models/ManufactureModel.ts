import { BaseModel } from "./BaseModel";
import { MessageModel } from "./MessageModel";

interface ManufacturerModel extends BaseModel, MessageModel {
  id: number | undefined;
  manufacturerName: string | undefined;
}

export type { ManufacturerModel };


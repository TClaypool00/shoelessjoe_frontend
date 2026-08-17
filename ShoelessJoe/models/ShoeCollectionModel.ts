import { BaseModel } from "./BaseModel";
import { FileModel } from "./FileModel";
import { MessageModel } from "./MessageModel";
import { ShoeModel } from "./ShoeModel";

interface ShoeCollectionModel extends BaseModel, MessageModel {
  readonly shoeCollectionId?: number;
  readonly nickName?: string;
  readonly modelId?: number;
  readonly modelName?: string;
  readonly manufacturerId?: number;
  readonly manufacturerName?: string;
  readonly userId?: number;
  readonly userDisplayName?: string;
  readonly isEditable?: boolean;
  readonly files?: FileModel[];
  readonly primaryPhoto?: FileModel;
  readonly shoes: ShoeModel[];
  //TODO: Need to model and manufacter drop downs data
}

export type { ShoeCollectionModel };


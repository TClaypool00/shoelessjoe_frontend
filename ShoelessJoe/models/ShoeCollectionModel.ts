import { BaseModel } from "./BaseModel";
import { FileModel } from "./FileModel";
import { MessageModel } from "./MessageModel";
import { ShoeModel } from "./ShoeModel";

interface ShoeCollectionModel extends BaseModel, MessageModel {
  readonly shoeCollectionId: number | undefined;
  readonly nickName: string | undefined;
  readonly modelId: number | undefined;
  readonly modelName: string | undefined;
  readonly manufactererId: number | undefined;
  readonly manufactererName: string | undefined;
  readonly userId: number | undefined;
  readonly userDisplayName: string | undefined;
  readonly files: FileModel[] | undefined;
  readonly shoeViewModel: ShoeModel[] | undefined;
  //TODO: Need to model and manufacter drop downs data
}

export type { ShoeCollectionModel };


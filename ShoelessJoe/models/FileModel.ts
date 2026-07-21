import { BaseModel } from "./BaseModel";
import { IFormFile } from "./IFormFile";
import { MessageModel } from "./MessageModel";

interface FileModel extends BaseModel, MessageModel {
  readonly fileId?: number;
  readonly description?: string;
  readonly isPrimaryPhoto?: boolean;
  readonly file?: IFormFile;
  readonly contentType?: string;
  readonly fileSize?: number;
  readonly width?: number;
  readonly height?: number;
  readonly imageURL?: string;
  readonly shoeCollectionId?: number;
  readonly purchaseMessageId?: number;
}

export type { FileModel };


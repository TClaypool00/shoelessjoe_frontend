import { BaseModel } from "./BaseModel";
import { IFormFile } from "./IFormFile";
import { MessageModel } from "./MessageModel";

interface FileModel extends BaseModel, MessageModel {
  readonly fileId?: number;
  readonly file?: IFormFile;
  readonly description?: string;
  readonly isPrimaryPhoto?: boolean;
}

export type { FileModel };


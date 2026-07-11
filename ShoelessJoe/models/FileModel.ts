import { BaseModel } from "./BaseModel";
import { IFormFile } from "./IFormFile";
import { MessageModel } from "./MessageModel";

interface FileModel extends BaseModel, MessageModel {
  readonly fileId?: number;
  readonly description?: string;
  readonly isPrimaryPhoto?: boolean;
  readonly file?: IFormFile;
}

export type { FileModel };


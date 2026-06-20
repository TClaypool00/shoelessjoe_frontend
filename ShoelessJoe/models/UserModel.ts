import { BaseModel } from "./BaseModel";
import { LoginModel } from "./LoginModel";
import { MessageModel } from "./MessageModel";
import { RefreshTokenModel } from "./RefreshTokenModel";

interface UserModel
  extends LoginModel, RefreshTokenModel, BaseModel, MessageModel {
  userId?: number;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
}

export type { UserModel };


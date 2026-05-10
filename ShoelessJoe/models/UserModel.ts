import { BaseModel } from "./BaseModel";
import { LoginModel } from "./LoginModel";
import { MessageModel } from "./MessageModel";
import { RefreshTokenModel } from "./RefreshTokenModel";

interface UserModel
  extends LoginModel, RefreshTokenModel, BaseModel, MessageModel {
  userId: number | null;
  firstName: string | null;
  lastName: string | null;
  phoneNumber: string | null;
}

export type { UserModel };


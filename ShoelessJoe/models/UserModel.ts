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

export function isUserModel(object: any): object is UserModel {
  return (
    object !== null &&
    typeof object === "object" &&
    (typeof object.firstName === "string" || object.firstName === null) &&
    (typeof object.userId === "number" || object.userId === null)
  );
}

export type { UserModel };


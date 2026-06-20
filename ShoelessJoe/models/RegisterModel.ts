import { UserModel } from "./UserModel";

interface RegisterModel extends UserModel {
  confirmPassword?: string;
}

export type { RegisterModel };


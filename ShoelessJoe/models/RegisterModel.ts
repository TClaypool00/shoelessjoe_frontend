import { UserModel } from "./UserModel";

interface RegisterModel extends UserModel {
  confirmPassword: string | null;
}

export type { RegisterModel };


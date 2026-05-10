import { EmailModel } from "./EmailModel";

interface LoginModel extends EmailModel {
  password: string | null;
}

export type { LoginModel };


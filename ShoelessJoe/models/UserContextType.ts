import { AuthUserModel } from "./AuthUserModel";
import { UserModel } from "./UserModel";

interface UserContextType {
  user: AuthUserModel | null;
  token: string | null;
  refreshToken: string | null;
  login: (model: UserModel) => void;
  logout: () => void;
}
export type { UserContextType };


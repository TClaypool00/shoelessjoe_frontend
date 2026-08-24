import { AuthUserModel } from "./AuthUserModel";
import { UserModel } from "./UserModel";

interface UserContextType {
  user: AuthUserModel | null;
  token: string | null;
  refreshToken: string | null;
  isReady: boolean;
  login: (model: UserModel) => void;
  logout: () => void;
  errors: string[] | null;
  setErrors: React.Dispatch<React.SetStateAction<string[] | null>>;
  okMessage: string;
  setOkMessage: React.Dispatch<React.SetStateAction<string>>;
  clearErrors: () => void;
}
export type { UserContextType };


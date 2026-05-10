import { getItem, removeItem, saveItem } from "@/helpers/axiosHelper";
import { AuthUserModel } from "@/models/AuthUserModel";
import { UserModel } from "@/models/UserModel";
import {
    FC,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import AuthContext, { Props } from "./AuthContext";

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("Conttext is null");
  }

  return context;
};

const AuthProvider: FC<Props> = ({ children }: Props) => {
  const [token, setToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUserModel | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const token = getItem("token");
    const refreshToken = getItem("refreshToken");

    if (token && refreshToken) {
      setToken(token);
      setRefreshToken(refreshToken);
    }

    setIsReady(true);
  }, []);

  const login = useCallback((model: UserModel): void => {
    saveItem("token", String(model.token));
    saveItem("refreshToken", String(model.refreshToken));
    setToken(model.token);
    setRefreshToken(model.refreshToken);
  }, []);

  const logout = useCallback(async () => {
    setToken(null);
    setRefreshToken(null);
    setUser(null);

    await removeItem("token");
    await removeItem("refreshToken");
  }, []);
  const value = useMemo(
    () => ({ token, refreshToken, user, login, logout }),
    [token, refreshToken, user, login, logout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;

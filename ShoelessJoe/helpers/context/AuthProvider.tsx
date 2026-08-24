import { getItem, removeItem, saveItem } from "@/helpers/axiosHelper";
import { AuthUserModel } from "@/models/AuthUserModel";
import { UserModel } from "@/models/UserModel";
import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import {
    FC,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import { useColorScheme } from "react-native";
import values from "../../app.json";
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
  const [errors, setErrors] = useState<string[] | null>(null);
  const [okMessage, setOkMessage] = useState(values.defaultValues.string);
  const colorScheme = useColorScheme();

  //#region  useEffect
  useEffect(() => {
    const token = getItem("token");
    const refreshToken = getItem("refreshToken");
    const userid = getItem("userId");

    if (token && refreshToken) {
      setToken(token);
      setRefreshToken(refreshToken);
      setUser({
        userId: Number(userid),
      });
    }

    setIsReady(true);
  }, []);
  //#endregion

  //#region useCallback
  const login = useCallback((model: UserModel): void => {
    saveItem("token", String(model.token));
    saveItem("refreshToken", String(model.refreshToken));
    saveItem("userId", String(model.userId));
    setToken(model.token);
    setRefreshToken(model.refreshToken);
    setUser({
      userId: Number(model.userId),
    });
  }, []);

  const logout = useCallback(async () => {
    setToken(null);
    setRefreshToken(null);
    setUser(null);

    await removeItem("token");
    await removeItem("refreshToken");
    await removeItem("userId");
  }, []);

  const clearErrors = () => {
    setErrors([]);
  };
  //#endregion

  const value = useMemo(
    () => ({
      token,
      refreshToken,
      user,
      isReady,
      login,
      logout,
      errors,
      setErrors,
      clearErrors,
      okMessage,
      setOkMessage,
    }),
    [token, refreshToken, user, isReady, login, logout, errors, okMessage],
  );
  return (
    <AuthContext.Provider value={value}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        {children}
      </ThemeProvider>
    </AuthContext.Provider>
  );
};

export default AuthProvider;

import { CONFIG } from "@/config";
import { RefreshTokenModel } from "@/models/RefreshTokenModel";
import { create } from "axios";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const api = create({
  baseURL: CONFIG.API_BASE_URL,
  timeout: CONFIG.TIMEOUT,
});

//#region Interceptors
api.interceptors.request.use((config) => {
  const token = getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !error.config._retry) {
      error.config._retry = true;
      let token: string = error.config.headers.Authorization;
      token = token.substring(token.indexOf("Bearer ") + "Bearer ".length);

      const model: RefreshTokenModel = {
        token: token,
        refreshToken: getItem("refreshToken"),
      };
      try {
        const data = await api.post<RefreshTokenModel>(
          "users/RefreshAccessToken",
          model,
        );
        const accessToken = String(data.data.token);
        saveItem("token", accessToken);

        if (
          data.data.refreshToken !== undefined &&
          getItem("refreshToken") !== data.data.refreshToken
        ) {
          saveItem("refreshToken", String(data.data.refreshToken));
        }

        error.config.headers.Authorization = `Bearer ${accessToken}`;

        return api.request(error.config);
      } catch (error: any) {
        throw error;
      }
    } else if (error.response.data) {
      throw error.response.data;
    } else {
      throw new TypeError(error);
    }
  },
);
//#endregion

//#region  Functions
export const saveItem = (key: string, value: string): void => {
  if (Platform.OS === "web") {
    localStorage.setItem(key, value);
  } else {
    SecureStore.setItem(key, value);
  }
};

export const getItem = (key: string): string | null => {
  if (Platform.OS === "web") {
    return localStorage.getItem(key);
  } else {
    return SecureStore.getItem(key);
  }
};

export const removeItem = async (key: string): Promise<void> => {
  if (Platform.OS === "web") {
    localStorage.removeItem(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
};

export const getErrors = (error: any): string[] => {
  const errorList: string[] = [];

  if (error) {
    if (typeof error === "string") {
      errorList.push(error);
    } else if (Array.isArray(error)) {
      errorList.push(...error.map(String));
    } else if (typeof error.message === "string") {
      errorList.push(error.message);
    } else {
      throw new TypeError("Not set");
    }
  }

  return errorList;
};
//#endregion

interface AxiosBackendError {
  message?: string | string[];
  status?: number;
}

export type { AxiosBackendError };

export default api;

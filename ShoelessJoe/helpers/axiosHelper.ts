import { CONFIG } from "@/config";
import { RefreshTokenModel } from "@/models/RefreshTokenModel";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const api = axios.create({
  baseURL: CONFIG.API_BASE_URL,
  timeout: CONFIG.TIMEOUT,
  headers: { "Content-Type": "application/json" },
});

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
      const data = await api.post("/users/RefreshAccessToken", model);
      const accessToken = data.data.token;
      saveItem("token", accessToken);

      if (
        data.data.refreshToken !== undefined &&
        getItem("refreshToken") !== data.data.refreshToken
      ) {
        saveItem("refreshToken", data.data.refreshToken);
      }

      error.config.headers.Authorization = `Bearer ${accessToken}`;
    } else if (error.response.data) {
      throw error.response.data;
    } else {
      throw new TypeError(error);
    }
  },
);

export function saveItem(key: string, value: string): void {
  if (Platform.OS === "web") {
    localStorage.setItem(key, value);
  } else {
    SecureStore.setItem(key, value);
  }
}

export function getItem(key: string): string | null {
  if (Platform.OS === "web") {
    return localStorage.getItem(key);
  } else {
    return SecureStore.getItem(key);
  }
}

export async function removeItem(key: string): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.removeItem(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
}

export function getErrors(error: any): string[] {
  const errorList: string[] = [];

  if (error) {
    if (typeof error === "string") {
      errorList.push(error);
    } else if (Array.isArray(error)) {
      errorList.push(...error.map((item) => String(item)));
    } else if (typeof error.message === "string") {
      errorList.push(error.message);
    } else {
      throw new TypeError("Not set");
    }
  }

  return errorList;
}

interface AxiosBackendError {
  message?: string | string[];
  status?: number;
}

export type { AxiosBackendError };

export default api;

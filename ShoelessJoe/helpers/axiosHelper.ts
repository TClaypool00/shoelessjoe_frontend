import { CONFIG } from "@/config";
import axios, { AxiosError } from "axios";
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

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     if (error.response?.status === 401 && !error.config._retry) {
//       error.config._retry = true;
//       try {
//         const model: RefreshTokenModel = {
//           token: error.config.headers.Authorization,
//           refreshToken: SecureStore.getItem("refreshToken"),
//         };
//         const { data } = await api.post("/users/refreshToken", model);
//         const accessToken = data.accessToken;
//         error.config.hearders.Authorization = `Bearer ${accessToken}`;

//         return api.request(error.config);
//       } catch (refreshError) {
//         console.log(refreshError);

//         throw refreshError;
//       }
//     }
//   },
// );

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

export function getErrors(error: AxiosError<unknown, any>): string[] {
  const errorList: string[] = [];

  if (axios.isAxiosError<AxiosBackendError>(error)) {
    if (
      error.response &&
      Array.isArray(error.response.data) &&
      error.response.data.every((item) => typeof item === "string")
    ) {
      const data = error.response.data;

      for (const item of data) {
        errorList.push(item);
      }
    } else if (
      error.response &&
      typeof error.response.data.message === "string"
    ) {
      errorList.push(error.response.data.message);
    } else {
      throw new TypeError("Error Type has not been checked");
    }
  }

  return errorList;
}

interface AxiosBackendError {
  message: string | undefined;
  status: number | undefined;
}

export type { AxiosBackendError };

export default api;

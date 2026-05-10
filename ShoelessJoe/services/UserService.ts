import {
  apiDeleteByIdAsync,
  apiGetAllAsync,
  apiGetSingleAsync,
  apiPostAsync,
  apiPostCreateAsync,
  apiPutUpdateAsync,
} from "@/helpers/ServiceHelper";
import { LoginModel } from "@/models/LoginModel";
import { BaseParameters } from "@/models/parameters/BaseParameters";
import { RefreshTokenModel } from "@/models/RefreshTokenModel";
import { RegisterModel } from "@/models/RegisterModel";
import { UserModel } from "@/models/UserModel";
import { AxiosError } from "axios";

const users = "users";

export async function getAllAsync(
  params: BaseParameters,
): Promise<UserModel[] | AxiosError> {
  return apiGetAllAsync<UserModel[], BaseParameters>(users, params);
}

export async function getSingleAsync(
  id: number,
): Promise<UserModel | AxiosError> {
  return apiGetSingleAsync<UserModel, null>(users, id);
}

export async function createAsync(
  data: RegisterModel,
): Promise<UserModel | AxiosError> {
  return apiPostCreateAsync<UserModel, RegisterModel>(users, data);
}

export async function loginAsync(
  data: LoginModel,
): Promise<UserModel | AxiosError> {
  return apiPostAsync<UserModel, LoginModel>(`${users}/login`, data);
}

export async function logOutAsync(
  data: RefreshTokenModel,
): Promise<string | AxiosError> {
  return apiPostAsync<string, RefreshTokenModel>(`${users}/logout`, data);
}

export async function updateAsync(
  id: number,
  data: UserModel,
): Promise<UserModel | AxiosError> {
  return apiPutUpdateAsync(users, id, data);
}

export async function deleteAsync(id: number): Promise<string | AxiosError> {
  return apiDeleteByIdAsync(users, id);
}

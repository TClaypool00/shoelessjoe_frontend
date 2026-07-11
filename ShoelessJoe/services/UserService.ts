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

const users = "users";

export async function getAllAsync(
  params: BaseParameters,
): Promise<UserModel[]> {
  return apiGetAllAsync<UserModel[], BaseParameters>(users, params);
}

export async function getSingleAsync(id: number): Promise<UserModel> {
  return apiGetSingleAsync<UserModel, null>(users, id);
}

export async function createAsync(data: RegisterModel): Promise<UserModel> {
  return apiPostCreateAsync<UserModel, RegisterModel>(users, data);
}

export async function loginAsync(data: LoginModel): Promise<UserModel> {
  return apiPostAsync<UserModel, LoginModel>(`${users}/login`, data);
}

export async function logOutAsync(data: RefreshTokenModel): Promise<string> {
  return apiPostAsync<string, RefreshTokenModel>(`${users}/logout`, data);
}

export async function refreshTokenAsync(
  data: RefreshTokenModel,
): Promise<RefreshTokenModel> {
  return apiPostAsync<RefreshTokenModel, RefreshTokenModel>(
    `${users}/RefreshAccessToken`,
    data,
  );
}

export async function updateAsync(
  id: number,
  data: UserModel,
): Promise<UserModel> {
  return apiPutUpdateAsync(users, id, data);
}

export async function deleteAsync(id: number): Promise<string> {
  return apiDeleteByIdAsync(users, id);
}

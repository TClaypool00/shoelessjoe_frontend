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

export const getAllAsync = (params: BaseParameters): Promise<UserModel[]> => {
  return apiGetAllAsync<UserModel[], BaseParameters>(users, params);
};

export const getSingleAsync = (id: number): Promise<UserModel> => {
  return apiGetSingleAsync<UserModel, null>(users, id);
};

export const createAsync = (data: RegisterModel): Promise<UserModel> => {
  return apiPostCreateAsync<UserModel, RegisterModel>(users, data);
};

export const loginAsync = (data: LoginModel): Promise<UserModel> => {
  return apiPostAsync<UserModel, LoginModel>(`${users}/login`, data);
};

export const logOutAsync = (data: RefreshTokenModel): Promise<string> => {
  return apiPostAsync<string, RefreshTokenModel>(`${users}/logout`, data);
};

export const updateAsync = (
  id: number,
  data: UserModel,
): Promise<UserModel> => {
  return apiPutUpdateAsync(users, id, data);
};

export const deleteAsync = (id: number): Promise<string> => {
  return apiDeleteByIdAsync(users, id);
};

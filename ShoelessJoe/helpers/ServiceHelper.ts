import { AxiosResponse } from "axios";
import api from "./axiosHelper";

//#region Header Objects
const JSONHeader = { "Content-Type": "application/json" };
const multipartHeaders = {
  "Content-Type": "multipart/form-data",
};
//#endregion

//#region Methods
//#region GET Methods
export const apiGetAsync = async <T, P>(
  url: string,
  params?: P,
): Promise<T> => {
  const response = await api.get<T>(url, {
    params: params,
    headers: JSONHeader,
  });
  return response.data;
};

export const apiGetAllAsync = <T, P>(table: string, params?: P): Promise<T> => {
  return apiGetAsync<T, P>(`${table}`, params);
};

export const apiGetAllActiveAsync = <T, P>(
  table: string,
  params?: P,
): Promise<T> => {
  return apiGetAllAsync<T, P>(`${table}/Active`, params);
};

export const apiGetSingleAsync = <T, P>(
  table: string,
  id: number,
  params?: P,
): Promise<T> => {
  return apiGetAsync<T, P>(`${table}/${id}`, params);
};
//#endregion

//#region POST Methods
export const apiPostAsync = async <T, D>(
  url: string,
  data?: D,
  hasPictures?: boolean,
): Promise<T> => {
  let response: AxiosResponse<T, any>;

  if (hasPictures && hasPictures === true) {
    response = await api.post<T>(url, data, {
      headers: multipartHeaders,
    });
  } else {
    response = await api.post<T>(url, data, {
      headers: JSONHeader,
    });
  }

  return response.data;
};

export const apiPostCreateAsync = <T, D>(
  table: string,
  data: D,
  hasPictures?: boolean,
): Promise<T> => {
  return apiPostAsync<T, D>(`${table}/`, data, hasPictures);
};
//#endregion

//#region  PUT Methods
export const apiPutAsync = async <T, D>(
  url: string,
  data?: D,
  hasPicture?: boolean,
): Promise<T> => {
  let response: AxiosResponse<T, any>;

  if (hasPicture && hasPicture === true) {
    response = await api.put<T>(url, data, {
      headers: multipartHeaders,
    });
  } else {
    response = await api.put<T>(url, data, {
      headers: JSONHeader,
    });
  }

  return response.data;
};

export const apiPutUpdateAsync = async <T, D>(
  table: string,
  id: number,
  data: D,
  hasPicture?: boolean,
): Promise<T> => {
  return apiPutAsync<T, D>(`${table}/${id}`, data, hasPicture);
};
//#endregion

//#region  DELETE Methods
export const apiDeleteByIdAsync = async <T>(
  table: string,
  id: number,
): Promise<T> => {
  const response = await api.delete<T>(`${table}/${id}`, {
    headers: JSONHeader,
  });

  return response.data;
};
//#endregion
//#endregion

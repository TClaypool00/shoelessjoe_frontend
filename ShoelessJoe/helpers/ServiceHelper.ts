import api from "./axiosHelper";

export const apiGetAsync = async <T, P>(
  url: string,
  params?: P,
): Promise<T> => {
  const response = await api.get<T>(url, { params: params });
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

export const apiPostAsync = async <T, D>(url: string, data?: D): Promise<T> => {
  const response = await api.post<T>(url, data);

  return response.data;
};

export const apiPostCreateAsync = <T, D>(
  table: string,
  data: D,
): Promise<T> => {
  return apiPostAsync<T, D>(`${table}/`, data);
};

export const apiPutAsync = async <T, D>(url: string, data?: D): Promise<T> => {
  const response = await api.put<T>(url, data);

  return response.data;
};

export const apiPutUpdateAsync = async <T, D>(
  table: string,
  id: number,
  data: D,
): Promise<T> => {
  return apiPutAsync<T, D>(`${table}/${id}`, data);
};

export const apiDeleteByIdAsync = async <T>(
  table: string,
  id: number,
): Promise<T> => {
  const response = await api.delete<T>(`${table}/${id}`);

  return response.data;
};

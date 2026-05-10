import { AxiosError } from "axios";
import api from "./axiosHelper";

export const apiGetAsync = async <T, P>(
  url: string,
  params?: P,
): Promise<T> => {
  try {
    const response = await api.get<T>(url, { params: params });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.log(axiosError);

    throw axiosError;
  }
};

export const apiGetAllAsync = async <T, P>(
  table: string,
  params?: P,
): Promise<T> => {
  try {
    const response = await apiGetAsync<T, P>(`${table}/`, params);

    return response;
  } catch (error) {
    const axiosError = error as AxiosError;

    throw axiosError;
  }
};

export const apiGetSingleAsync = async <T, P>(
  table: string,
  id: number,
  params?: P,
): Promise<T> => {
  try {
    const response = await apiGetAsync<T, P>(`${table}/${id}`, params);

    return response;
  } catch (error) {
    const axiosError = error as AxiosError;

    throw axiosError;
  }
};

export const apiPostAsync = async <T, D>(url: string, data?: D): Promise<T> => {
  try {
    const response = await api.post<T>(url, data);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.log(axiosError);

    throw axiosError;
  }
};

export const apiPostCreateAsync = async <T, D>(
  table: string,
  data: D,
): Promise<T> => {
  try {
    return await apiPostAsync<T, D>(`${table}/`, data);
  } catch (error) {
    const axiosError = error as AxiosError;
    console.log(axiosError);

    throw axiosError;
  }
};

export const apiPutAsync = async <T, D>(url: string, data?: D): Promise<T> => {
  try {
    const response = await api.put<T>(url, data);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;
    console.log(axiosError);

    throw axiosError;
  }
};

export const apiPutUpdateAsync = async <T, D>(
  table: string,
  id: number,
  data: D,
): Promise<T> => {
  try {
    const response = await api.put<T>(`${table}/${id}`, data);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;

    throw axiosError;
  }
};

export const apiDeleteByIdAsync = async <T>(
  table: string,
  id: number,
): Promise<T> => {
  try {
    const response = await api.delete<T>(`${table}/${id}`);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;

    throw axiosError;
  }
};

import {
  apiGetAllAsync,
  apiGetSingleAsync,
  apiPostCreateAsync,
  apiPutUpdateAsync,
} from "@/helpers/ServiceHelper";
import { ForSellShoeParameters } from "@/models/parameters/ForSellShoeParameters";
import { ShoeCollectionParameters } from "@/models/parameters/ShoeCollectionParameters";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { ShoeCollectionViewModelAndPages } from "@/models/withIndexes/ShoeCollectionViewModelAndPages";

const table = "shoeCollections";

export const getAllShoeCollectionsAsync = (
  params?: ShoeCollectionParameters,
) => {
  return apiGetAllAsync<
    ShoeCollectionViewModelAndPages,
    ShoeCollectionParameters
  >(table, params);
};

export const getForSaleShoeCollectionsAsync = (
  params?: ForSellShoeParameters,
) => {
  return apiGetAllAsync<ShoeCollectionViewModelAndPages, ForSellShoeParameters>(
    `${table}/ForSale`,
    params,
  );
};

export const getShoeCollectionByIdAsync = (id: number) => {
  return apiGetSingleAsync<ShoeCollectionModel, undefined>(table, id);
};

export const createShoeCollectionAsync = (
  body: FormData,
  hasPictures?: boolean,
) => {
  return apiPostCreateAsync<ShoeCollectionModel, FormData>(
    table,
    body,
    hasPictures,
  );
};

export const updateShoeCollectionAsync = (
  body: FormData,
  id: number,
  hasPicture?: boolean,
) => {
  return apiPutUpdateAsync<ShoeCollectionModel, FormData>(
    table,
    id,
    body,
    hasPicture,
  );
};

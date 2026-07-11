import { apiGetAllAsync, apiPostCreateAsync } from "@/helpers/ServiceHelper";
import { ShoeCollectionParameters } from "@/models/parameters/ShoeCollectionParameters";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { ShoeCollectionViewModelAndPages } from "@/models/withIndexes/ShoeCollectionViewModelAndPages";

const table = "shoeCollections";

export function getAllShoeCollectionsAsync(params?: ShoeCollectionParameters) {
  return apiGetAllAsync<
    ShoeCollectionViewModelAndPages,
    ShoeCollectionParameters
  >(table, params);
}

export function createShoeCollectionAsync(
  body: FormData,
  hasPictures?: boolean,
) {
  return apiPostCreateAsync<ShoeCollectionModel, FormData>(
    table,
    body,
    hasPictures,
  );
}

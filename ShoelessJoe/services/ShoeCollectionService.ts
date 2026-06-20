import { apiGetAllAsync, apiPostCreateAsync } from "@/helpers/ServiceHelper";
import { ShoeCollectionParameters } from "@/models/parameters/ShoeCollectionParameters";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";

const table = "shoeCollections";

export function getAllShoeCollectionsAsync(params?: ShoeCollectionParameters) {
  return apiGetAllAsync<ShoeCollectionModel[], ShoeCollectionParameters>(
    table,
    params,
  );
}

export function createShoeCollectionAsync(body: ShoeCollectionModel) {
  return apiPostCreateAsync<ShoeCollectionModel, ShoeCollectionModel>(
    table,
    body,
  );
}

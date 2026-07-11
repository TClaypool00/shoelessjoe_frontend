import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";

declare global {
  interface FormData {
    fillShoeCollection(shoeCollection: ShoeCollectionModel): void;
  }
}

export { };


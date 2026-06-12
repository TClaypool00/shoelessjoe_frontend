import { ManufacturerModel } from "./ManufactureModel";

export interface ModelModel extends ManufacturerModel {
  modelId?: number;
  name?: string;
}

export function isModel(object: any): object is ModelModel {
  return (
    object !== null &&
    typeof object === "object" &&
    typeof object.modelId === "number" &&
    typeof object.name === "string"
  );
}

export function isModelArray(object: any): object is ModelModel[] {
  if (!Array.isArray(object)) {
    return false;
  }

  return object.every((item) => isModel(item));
}

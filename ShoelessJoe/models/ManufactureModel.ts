import { BaseModel } from "./BaseModel";
import { MessageModel } from "./MessageModel";

interface ManufacturerModel extends BaseModel, MessageModel {
  manufacturerId?: number;
  manufacturerName?: string;
}

export function isManufacturerModel(object: any): object is ManufacturerModel {
  return (
    object !== undefined &&
    typeof object === "object" &&
    (typeof object.manufacturerId === "number" ||
      object.manufacturerId === undefined) &&
    (typeof object.manufacturerName === "string" ||
      object.manufacturerName === undefined)
  );
}

export function isManufacturerModelArray(
  object: any,
): object is ManufacturerModel[] {
  if (!Array.isArray(object)) {
    return false;
  }

  return object.every((item) => isManufacturerModel(item));
}

export type { ManufacturerModel };


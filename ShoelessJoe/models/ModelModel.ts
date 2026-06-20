import { ManufacturerModel } from "./ManufactureModel";

export interface ModelModel extends ManufacturerModel {
  modelId?: number;
  name?: string;
}

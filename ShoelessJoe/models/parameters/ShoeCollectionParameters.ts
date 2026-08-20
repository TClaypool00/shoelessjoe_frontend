import { BaseParameters } from "./BaseParameters";

export interface ShoeCollectionParameters extends BaseParameters {
  modelId?: number;
  userId?: number;
  matchOrNotMatchUserId?: boolean;
}

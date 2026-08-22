import type { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
  index: undefined;
  "shoes/create": undefined;
  "shoes/index": undefined;
  "shoes/details": { id?: number };
  "purchases/details": { id?: number };
};

export type HomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "index"
>;
export type CreateShoesProps = NativeStackScreenProps<
  RootStackParamList,
  "shoes/create"
>;

export type ShoesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "shoes/index"
>;

export type ShoeDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "shoes/details"
>;

export type PurchaseDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "purchases/details"
>;

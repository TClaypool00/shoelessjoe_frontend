import { isNativeFile } from "@/models/IFormFile";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { Slot } from "expo-router";
import { Platform } from "react-native";
import AuthProvider from "../helpers/context/AuthProvider";

if (!FormData.prototype.fillShoeCollection) {
  FormData.prototype.fillShoeCollection = function (
    this: FormData,
    shoeCollection: ShoeCollectionModel,
  ): void {
    this.append("shoeCollectionId", String(shoeCollection.shoeCollectionId));

    this.append("nickName", String(shoeCollection.nickName));
    this.append("modelId", String(shoeCollection.modelId));
    this.append("manufacturerId", String(shoeCollection.manufacturerId));
    this.append("isActive", String(shoeCollection.isActive));
    this.append("userId", String(shoeCollection.userId));

    if (shoeCollection.shoes.length > 0) {
      shoeCollection.shoes.forEach((shoe, index) => {
        this.append(`shoes[${index}].shoeId`, String(shoe.shoeId));
        this.append(`shoes[${index}].nickName`, String(shoe.nickName));
        this.append(`shoes[${index}].size`, String(shoe.size));
        this.append(
          `shoes[${index}].shoeCollectionId`,
          String(shoe.shoeCollectionId),
        );
        this.append(`shoes[${index}].isActive`, String(shoe.isActive));
        this.append(`shoes[${index}].footOptionId`, String(shoe.footOptionId));
      });
    }

    if (shoeCollection.files && shoeCollection.files.length > 0) {
      shoeCollection.files.forEach((file, index) => {
        if (file.fileId && file.fileId > 0) {
          this.append(`files[${index}].fileId`, String(file.fileId));
        }
        this.append(
          `files[${index}].isPrimaryPhoto`,
          String(file.isPrimaryPhoto),
        );
        this.append(`files[${index}].isActive`, String(file.isActive));
        this.append(
          `files[${index}].shoeCollectionId`,
          String(shoeCollection.shoeCollectionId),
        );

        if (file.file) {
          if (Platform.OS === "web" && file.file instanceof File) {
            this.append(`files[${index}].file`, file.file);
          } else if (isNativeFile(file.file)) {
            this.append(`files[${index}].file`, {
              uri: file.file.uri,
              name: file.file.name,
              type: file.file.type ?? "application/octet-stream",
            } as any);
          }
        }
      });
    }
  };
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}

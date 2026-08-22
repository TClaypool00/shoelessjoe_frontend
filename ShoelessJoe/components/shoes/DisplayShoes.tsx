import { RootStackParamList } from "@/models/TopTabParamList ";
import { ShoeCollectionViewModelAndPages } from "@/models/withIndexes/ShoeCollectionViewModelAndPages";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "expo-router";
import React from "react";
import { Pressable } from "react-native";
import values from "../../app.json";
import AuthenticatedImage from "../images/AuthenticatedImage";
import { ThemedText } from "../themed-text";

interface DisplayShoesProps {
  readonly shoeCollection: ShoeCollectionViewModelAndPages;
}

const DisplayShoes = ({ shoeCollection }: DisplayShoesProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  if (
    shoeCollection.viewModels &&
    shoeCollection.viewModels.length > values.defaultValues.number
  ) {
    return (
      <>
        {shoeCollection.viewModels.map((shoe) => {
          return (
            <Pressable
              key={shoe.shoeCollectionId}
              onPress={() =>
                shoe.purchaseId
                  ? navigation.navigate("purchases/details", {
                      id: shoe.purchaseId,
                    })
                  : navigation.navigate("shoes/details", {
                      id: shoe.shoeCollectionId,
                    })
              }
            >
              {shoe.primaryPhoto?.imageURL && (
                <AuthenticatedImage imageUrl={shoe.primaryPhoto.imageURL} />
              )}
              <ThemedText>{shoe.nickName}</ThemedText>
              <ThemedText>{String(shoe.isActive)}</ThemedText>
            </Pressable>
          );
        })}
      </>
    );
  } else {
    return null;
  }
};

export default DisplayShoes;

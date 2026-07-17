import BasePage from "@/components/pages/BasePage";
import DisplayShoes from "@/components/shoes/DisplayShoes";
import { ThemedText } from "@/components/themed-text";
import ThemedLink from "@/components/ThemedLink";
import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { ShoesScreenProps } from "@/models/TopTabParamList ";
import { ShoeCollectionViewModelAndPages } from "@/models/withIndexes/ShoeCollectionViewModelAndPages";
import { getAllShoeCollectionsAsync } from "@/services/ShoeCollectionService";
import React, { useEffect, useState } from "react";
import values from "../../../app.json";

export default function ShoesScreen({
  navigation,
}: Readonly<ShoesScreenProps>) {
  const { user, setErrors, clearErrors } = useAuth();
  const [shoeCollection, setShoeCollection] =
    useState<ShoeCollectionViewModelAndPages>({});
  const [message, setMessage] = useState(values.defaultValues.string);

  useEffect(() => {
    async function getShoes() {
      if (user) {
        try {
          const response = await getAllShoeCollectionsAsync({
            userId: user.userId,
          });

          setShoeCollection(response);
        } catch (error: any) {
          if (error.statusCode === values.httpErrors.notFound) {
            setMessage(error.message);
          } else {
            setErrors(getErrors(error));
          }
        }
      }
    }

    clearErrors();
    getShoes();
  }, [setErrors, user, clearErrors]);

  return (
    <BasePage header={values.shoe.pages.index}>
      {message === values.defaultValues.string ? (
        <DisplayShoes shoeCollection={shoeCollection} />
      ) : (
        <>
          <ThemedText>{message}</ThemedText>
          <ThemedText>
            {values.shoeCollection.errors.notFound.text}
            <ThemedLink onPress={() => navigation.navigate("shoes/create")}>
              {values.shoeCollection.errors.notFound.linkText}
            </ThemedLink>
          </ThemedText>
        </>
      )}
    </BasePage>
  );
}

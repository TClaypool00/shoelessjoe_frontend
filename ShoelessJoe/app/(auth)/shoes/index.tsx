import BasePage from "@/components/pages/BasePage";
import DisplayShoes from "@/components/shoes/DisplayShoes";
import { ThemedText } from "@/components/themed-text";
import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { ShoeCollectionViewModelAndPages } from "@/models/withIndexes/ShoeCollectionViewModelAndPages";
import { getAllShoeCollectionsAsync } from "@/services/ShoeCollectionService";
import React, { useEffect, useState } from "react";
import values from "../../../app.json";

export default function ShoesScreen() {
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
          if (error.statusCode === 404) {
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
    <BasePage header="My Shoes">
      {message === values.defaultValues.string ? (
        <DisplayShoes shoeCollection={shoeCollection} />
      ) : (
        <>
          <ThemedText>{message}</ThemedText>
          <ThemedText>Create shoe(s) by clicking</ThemedText>
        </>
      )}
    </BasePage>
  );
}

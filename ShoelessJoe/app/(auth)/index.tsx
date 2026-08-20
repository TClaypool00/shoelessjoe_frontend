import BasePage from "@/components/pages/BasePage";
import DisplayShoes from "@/components/shoes/DisplayShoes";
import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { HomeScreenProps } from "@/models/TopTabParamList ";
import { ShoeCollectionViewModelAndPages } from "@/models/withIndexes/ShoeCollectionViewModelAndPages";
import { getForSaleShoeCollectionsAsync } from "@/services/ShoeCollectionService";
import { useEffect, useState } from "react";
import values from "../../app.json";

const Index = ({ navigation }: HomeScreenProps) => {
  const { clearErrors, setErrors, user } = useAuth();
  const [shoeCollection, setShoeCollection] =
    useState<ShoeCollectionViewModelAndPages>({});

  useEffect(() => {
    if (!user) {
      navigation.navigate("index");

      return;
    }

    async function getShoes() {
      try {
        const response = await getForSaleShoeCollectionsAsync({
          userId: user?.userId,
        });
        setShoeCollection(response);
      } catch (error: any) {
        setErrors(getErrors(error));
      }
    }

    clearErrors();

    getShoes();
  }, [clearErrors, navigation, setErrors, user]);

  return (
    <BasePage header={values.home.title}>
      <DisplayShoes shoeCollection={shoeCollection} />
    </BasePage>
  );
};

export default Index;

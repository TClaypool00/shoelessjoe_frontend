import BasePage from "@/components/pages/BasePage";
import ShoeInfo from "@/components/shoes/ShoeInfo";
import { getErrors } from "@/helpers/axiosHelper";
import { useAuth } from "@/helpers/context/AuthProvider";
import { ShoeCollectionModel } from "@/models/ShoeCollectionModel";
import { ShoeDetailsScreenProps } from "@/models/TopTabParamList ";
import { getShoeCollectionByIdAsync } from "@/services/ShoeCollectionService";
import React, { useEffect, useState } from "react";

const ShoeDetailsScreen = ({
  route,
  navigation,
}: Readonly<ShoeDetailsScreenProps>) => {
  const { id } = route.params;
  const { setErrors } = useAuth();
  const [shoeCollection, setShoeCollection] = useState<
    ShoeCollectionModel | undefined
  >(undefined);

  useEffect(() => {
    if (!id) {
      setErrors(["id is required"]);
      navigation.navigate("index");

      return;
    }

    const loadData = async () => {
      try {
        const response = await getShoeCollectionByIdAsync(id);
        setShoeCollection(response);
      } catch (error: any) {
        setErrors(getErrors(error));
      }
    };

    loadData();
  }, [id, setErrors, navigation]);

  if (shoeCollection) {
    return (
      <BasePage header={`${shoeCollection.nickName}`}>
        <ShoeInfo shoe={shoeCollection} setShoe={setShoeCollection} />
      </BasePage>
    );
  }
};

export default ShoeDetailsScreen;

import { useAuth } from "@/helpers/context/AuthProvider";
import { ShoeCollectionViewModelAndPages } from "@/models/withIndexes/ShoeCollectionViewModelAndPages";
import React from "react";
import AuthenticatedImage from "../images/AuthenticatedImage";
import { ThemedText } from "../themed-text";

interface DisplayShoesProps {
  readonly shoeCollection: ShoeCollectionViewModelAndPages;
}

const DisplayShoes = ({ shoeCollection }: DisplayShoesProps) => {
  const { token } = useAuth();

  if (shoeCollection.viewModels && shoeCollection.viewModels.length > 0) {
    return (
      <>
        {shoeCollection.viewModels.map((shoe) => {
          return (
            <React.Fragment key={shoe.shoeCollectionId}>
              {shoe.primaryPhoto?.imageURL && (
                <AuthenticatedImage imageUrl={shoe.primaryPhoto.imageURL} />
              )}
              <ThemedText>{shoe.nickName}</ThemedText>
              <ThemedText>{String(shoe.isActive)}</ThemedText>
            </React.Fragment>
          );
        })}
      </>
    );
  } else {
    return <ThemedText>No Shoes found.</ThemedText>;
  }
};

export default DisplayShoes;

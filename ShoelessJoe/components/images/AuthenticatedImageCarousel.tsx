import React, { useRef, useState } from "react";
import { FlatList, useWindowDimensions, View } from "react-native";
import { isMobile } from "../../helpers/demisionHelper";
import { FileModel } from "../../models/FileModel";
import Button from "../Button";
import Modal from "../Modal";
import AuthenticatedImage from "./AuthenticatedImage";

interface AuthenticatedImageCarouselProps {
  readonly files: FileModel[];
}

const AuthenticatedImageCarousel = ({
  files,
}: AuthenticatedImageCarouselProps) => {
  const { width } = useWindowDimensions();
  const carouselWidth = width * 0.8;
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [fullScreenImageUrl, setFullScreenImageUrl] = useState<string>();
  const imageListRef = useRef<FlatList<FileModel>>(null);

  const renderItem = ({ item }: { item: FileModel }) => (
    <View
      style={{
        alignItems: "center",
        backgroundColor: "#f7f7f7",
        borderColor: "#e1e1e1",
        borderRadius: 12,
        borderWidth: 1,
        height: 190,
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
        width: carouselWidth,
        elevation: 3,
      }}
    >
      {item.imageURL ? (
        <>
          <AuthenticatedImage
            imageUrl={item.imageURL}
            style={{ height: 180, width: carouselWidth - 24 }}
          />
          <Button
            buttonText="Full screen"
            onPress={() => setFullScreenImageUrl(item.imageURL)}
            buttonTextStyles={{ fontSize: 11 }}
            buttonStyles={{
              backgroundColor: "rgba(255, 255, 255, 0.88)",
              borderRadius: 6,
              elevation: 1,
              height: 32,
              padding: 4,
              width: 100,
            }}
            viewStyles={{
              flex: 0,
              position: "absolute",
              right: 8,
              top: 8,
              width: 100,
              zIndex: 1,
            }}
          />
        </>
      ) : null}
    </View>
  );

  const moveToImage = (index: number) => {
    const nextIndex = Math.max(0, Math.min(index, files.length - 1));

    setActiveImageIndex(nextIndex);
    imageListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
  };

  return (
    <>
      <View
        style={{
          alignSelf: "center",
          marginBottom: isMobile(width) ? 20 : 0,
          width: carouselWidth,
        }}
      >
        <FlatList
          ref={imageListRef}
          data={files}
          renderItem={renderItem}
          keyExtractor={(item, index) =>
            item.fileId != null
              ? String(item.fileId)
              : `${item.imageURL ?? "file"}-${index}`
          }
          style={{ height: 190, width: carouselWidth }}
          contentContainerStyle={{ paddingHorizontal: 0 }}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={carouselWidth}
          snapToAlignment="center"
          decelerationRate="fast"
          bounces={false}
          onMomentumScrollEnd={(event) => {
            setActiveImageIndex(
              Math.round(event.nativeEvent.contentOffset.x / carouselWidth),
            );
          }}
        />
        {files.length > 1 && (
          <View
            style={{
              alignSelf: "center",
              flexDirection: "row",
              marginTop: 12,
              width: carouselWidth,
            }}
          >
            <Button
              buttonText="Previous"
              onPress={() => moveToImage(activeImageIndex - 1)}
              buttonStyles={{ height: 44, marginHorizontal: 6 }}
              viewStyles={{ flex: 1 }}
            />
            <Button
              buttonText="Next"
              onPress={() => moveToImage(activeImageIndex + 1)}
              buttonStyles={{ height: 44, marginHorizontal: 6 }}
              viewStyles={{ flex: 1 }}
            />
          </View>
        )}
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={!!fullScreenImageUrl}
        onRequestClose={() => setFullScreenImageUrl(undefined)}
      >
        {fullScreenImageUrl ? (
          <View
            style={{
              height: Math.min(width * 0.8, 600),
              position: "relative",
              width: Math.min(width * 0.8, 600),
            }}
          >
            <AuthenticatedImage
              imageUrl={fullScreenImageUrl}
              style={{
                height: Math.min(width * 0.8, 600),
                width: Math.min(width * 0.8, 600),
              }}
            />
            <Button
              buttonText="Close"
              onPress={() => setFullScreenImageUrl(undefined)}
              buttonTextStyles={{ fontSize: 11 }}
              buttonStyles={{
                backgroundColor: "rgba(255, 255, 255, 0.88)",
                borderRadius: 6,
                elevation: 1,
                height: 32,
                padding: 4,
                width: 72,
              }}
              viewStyles={{
                flex: 0,
                position: "absolute",
                right: 8,
                top: 8,
                width: 72,
                zIndex: 1,
              }}
            />
          </View>
        ) : null}
      </Modal>
    </>
  );
};

export default AuthenticatedImageCarousel;

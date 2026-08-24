import { getFileByUrl } from "@/services/FileService";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ImageStyle, StyleProp } from "react-native";

interface AuthenticatedImageProps {
  readonly imageUrl: string;
  readonly style?: StyleProp<ImageStyle>;
}

const AuthenticatedImage = ({ imageUrl, style }: AuthenticatedImageProps) => {
  const [uri, setUri] = useState<string>();

  useEffect(() => {
    let objectUrl: string;
    let isActive = true;
    setUri(undefined);

    const loadImage = async () => {
      try {
        const response = await getFileByUrl(String(imageUrl));

        objectUrl = URL.createObjectURL(response.data);
        if (isActive) {
          setUri(objectUrl);
        } else {
          URL.revokeObjectURL(objectUrl);
        }
      } catch {
        if (isActive) {
          setUri(undefined);
        }
      }
    };

    loadImage();

    return () => {
      isActive = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [imageUrl]);

  if (!uri) {
    return <ActivityIndicator />;
  }

  return (
    <Image source={{ uri }} style={[{ height: 100, width: 100 }, style]} />
  );
};
export default AuthenticatedImage;

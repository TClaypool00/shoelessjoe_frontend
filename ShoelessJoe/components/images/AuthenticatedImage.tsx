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

    const loadImage = async () => {
      const response = await getFileByUrl(String(imageUrl));

      objectUrl = URL.createObjectURL(response.data);
      setUri(objectUrl);
    };

    loadImage();

    return () => {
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

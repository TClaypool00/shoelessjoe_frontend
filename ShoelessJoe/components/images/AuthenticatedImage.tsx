import api from "@/helpers/axiosHelper";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image } from "react-native";

interface AuthenticatedImageProps {
  readonly imageUrl: string;
}

const AuthenticatedImage = ({ imageUrl }: AuthenticatedImageProps) => {
  const [uri, setUri] = useState<string>();

  useEffect(() => {
    let objectUrl: string;

    const loadImage = async () => {
      const response = await api.get(imageUrl, {
        responseType: "blob",
      });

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

  return <Image source={{ uri }} style={{ height: 100, width: 100 }} />;
};
export default AuthenticatedImage;

import React from "react";
import { StyleProp, TextStyle } from "react-native";
import { ThemedText } from "./themed-text";

interface ThemedLinkProps {
  children?: React.ReactNode;
  style?: StyleProp<TextStyle>;
  onPress?: () => void;
}

const ThemedLink = ({ children, style, onPress }: ThemedLinkProps) => {
  return (
    <ThemedText onPress={onPress} style={style}>
      {children}
    </ThemedText>
  );
};

export default ThemedLink;

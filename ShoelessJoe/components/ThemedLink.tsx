import { useTheme } from "@react-navigation/native";
import { Href, Link } from "expo-router";
import React from "react";
import { StyleProp, TextStyle } from "react-native";

interface ThemedLinkProps {
  link: Href;
  children?: React.ReactNode;
  style?: StyleProp<TextStyle>;
}

const ThemedLink = ({ link, children, style }: ThemedLinkProps) => {
  const { colors } = useTheme();

  return (
    <Link
      href={link}
      style={[{ color: colors.primary, fontWeight: "bold" }, style]}
    >
      {children}
    </Link>
  );
};

export default ThemedLink;

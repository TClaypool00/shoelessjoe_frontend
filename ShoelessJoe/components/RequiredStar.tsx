import React from "react";
import { StyleProp, TextStyle } from "react-native";
import ErrorMessage from "./ErrorMessage";

interface RequiredStarProps {
  readonly styles?: StyleProp<TextStyle>;
}

function RequiredStar({ styles }: RequiredStarProps) {
  return <ErrorMessage styles={styles} message=" *" />;
}

export default RequiredStar;

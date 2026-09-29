import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import PlusButton from "./PlusButton";

interface MinusButonProps {
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

const MinusButton = ({ onPress, style }: MinusButonProps) => {
  return <PlusButton onPress={onPress} color="red" text="-" style={[style]} />;
};

export default MinusButton;

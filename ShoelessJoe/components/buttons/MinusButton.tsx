import React from "react";
import PlusButton from "./PlusButton";

interface MinusButonProps {
  onPress: () => void;
}

const MinusButton = ({ onPress }: MinusButonProps) => {
  return <PlusButton onPress={onPress} color="red" text="-" />;
};

export default MinusButton;

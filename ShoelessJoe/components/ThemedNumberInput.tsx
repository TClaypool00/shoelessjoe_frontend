import React from "react";
import ThemedTextInput, { ThemedTextInputProps } from "./ThemedTextInput";

const ThemedNumberInput = ({
  placeHolderValue,
  styles,
  value,
  onBlur,
  secureTextEntry,
  onChange,
}: ThemedTextInputProps) => {
  return (
    <ThemedTextInput
      placeHolderValue={placeHolderValue}
      styles={styles}
      value={value}
      onBlur={onBlur}
      inputMode="numeric"
      secureTextEntry={secureTextEntry}
      onChange={onChange}
    />
  );
};

export default ThemedNumberInput;

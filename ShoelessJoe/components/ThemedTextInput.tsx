import { Noop } from "react-hook-form";
import { StyleProp, TextInput, useColorScheme } from "react-native";

interface ThemedTextInputProps {
  readonly placeHolderValue: string;
  readonly styles?: StyleProp<any>;
  readonly value?: string;
  readonly onBlur?: Noop;
  readonly secureTextEntry?: boolean;
  readonly onChange?: (...event: any[]) => void;
}

function ThemedTextInput({
  placeHolderValue,
  styles,
  value,
  onBlur,
  onChange,
  secureTextEntry,
}: ThemedTextInputProps) {
  const isDarkMode: boolean = useColorScheme() === "dark";

  return (
    <TextInput
      placeholder={placeHolderValue}
      placeholderTextColor={isDarkMode ? "#AAAAAA" : "#666666"}
      keyboardAppearance={isDarkMode ? "dark" : "light"}
      onBlur={onBlur}
      onChangeText={onChange ? (value) => onChange(value) : undefined}
      value={value}
      secureTextEntry={secureTextEntry}
      style={[
        styles,
        {
          color: isDarkMode ? "#FFFFFF" : "#000000",
          backgroundColor: isDarkMode ? "#333333" : "#F0F0F0",
        },
      ]}
    />
  );
}

export default ThemedTextInput;

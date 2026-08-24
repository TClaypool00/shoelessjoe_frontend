import { mobileStyles } from "@/styles/styles";
import { Noop } from "react-hook-form";
import {
  ColorValue,
  InputModeOptions,
  StyleProp,
  TextInput,
  useColorScheme,
} from "react-native";

interface ThemedTextInputProps extends InputModeProps {
  readonly placeHolderValue: string;
  readonly styles?: StyleProp<any>;
  readonly value?: any;
  readonly onBlur?: Noop;
  readonly secureTextEntry?: boolean;
  readonly backgroundColor?: ColorValue;
  readonly borderColor?: ColorValue;
  readonly onChange?: (...event: any[]) => void;
}

interface InputModeProps {
  readonly inputMode?: InputModeOptions;
}

const ThemedTextInput = ({
  placeHolderValue,
  styles,
  value,
  onBlur,
  onChange,
  secureTextEntry,
  backgroundColor,
  borderColor,
  inputMode = "text",
}: ThemedTextInputProps) => {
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
      inputMode={inputMode}
      style={[
        mobileStyles.input,
        styles,
        {
          color: isDarkMode ? "#FFFFFF" : "#000000",
          backgroundColor:
            backgroundColor ?? (isDarkMode ? "#333333" : "#F0F0F0"),
          borderColor,
        },
      ]}
    />
  );
};

export default ThemedTextInput;

export type { InputModeProps, ThemedTextInputProps };


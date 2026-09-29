import { mobileStyles } from "@/styles/styles";
import { Noop } from "react-hook-form";
import {
  ColorValue,
  InputModeOptions,
  StyleProp,
  TextInput,
  TextStyle,
  useColorScheme
} from "react-native";

interface ThemedTextInputProps extends InputModeProps {
  readonly placeHolderValue: string;
  readonly styles?: StyleProp<TextStyle>;
  readonly value?: any;
  readonly onBlur?: Noop;
  readonly secureTextEntry?: boolean;
  readonly backgroundColor?: ColorValue;
  readonly borderColor?: ColorValue;
  readonly onChange?: (...event: any[]) => void;
  readonly multiline?: boolean;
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
  multiline,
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
      multiline={multiline}
      numberOfLines={multiline ? 3 : undefined}
      style={[
        mobileStyles.input,
        {
          color: isDarkMode ? "#F2EEE7" : "#18232D",
          backgroundColor:
            backgroundColor ?? (isDarkMode ? "#24333F" : "#FFFFFF"),
          borderColor: borderColor ?? (isDarkMode ? "#40515D" : "#D9D4CA"),
          padding: 8,
        },
        styles,
      ]}
    />
  );
};

export default ThemedTextInput;

export type { InputModeProps, ThemedTextInputProps };


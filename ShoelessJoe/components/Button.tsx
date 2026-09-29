import { currentStyles } from "@/styles/styles";
import {
  ColorValue,
  GestureResponderEvent,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  useColorScheme,
  useWindowDimensions,
  View,
  ViewStyle,
} from "react-native";
import { ThemedText } from "./themed-text";

interface ButtonProps {
  readonly onPress: (event: GestureResponderEvent) => void;
  readonly buttonText: string;
  readonly buttonStyles?: StyleProp<ViewStyle>;
  readonly buttonTextStyles?: StyleProp<TextStyle>;
  readonly viewStyles?: StyleProp<ViewStyle>;
  readonly backgroundColor?: ColorValue;
}

function Button({
  buttonText,
  onPress,
  buttonStyles,
  buttonTextStyles,
  viewStyles,
  backgroundColor,
}: ButtonProps) {
  const { width } = useWindowDimensions();
  const styles = currentStyles(width);
  const isDarkMode = useColorScheme() === "dark";

  return (
    <View
      style={[
        {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },
        viewStyles,
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        style={[
          styles.button,
          {
            backgroundColor:
              backgroundColor ?? (isDarkMode ? "#e9a06f" : "#d45d3f"),
          },
          buttonStyles,
        ]}
      >
        <ThemedText
          style={[
            {
              color: isDarkMode ? "#18232d" : "#ffffff",
              fontWeight: "700",
            },
            buttonTextStyles,
          ]}
        >
          {buttonText}
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

export default Button;

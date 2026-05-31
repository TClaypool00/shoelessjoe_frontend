import { globalStyles } from "@/styles/styles";
import {
  GestureResponderEvent,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

interface ButtonProps {
  readonly onPress: (event: GestureResponderEvent) => void;
  readonly buttonText: string;
  readonly buttonStyles?: StyleProp<ViewStyle>;
  readonly buttonTextStyles?: StyleProp<TextStyle>;
}

function Button({
  buttonText,
  onPress,
  buttonStyles,
  buttonTextStyles,
}: ButtonProps) {
  return (
    <ThemedView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "transparent",
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        style={[buttonStyles, globalStyles.button]}
      >
        <ThemedText style={buttonTextStyles}>{buttonText}</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

export default Button;

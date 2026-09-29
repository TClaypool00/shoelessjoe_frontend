import React from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface PlusButtonProps {
  onPress: () => void;
  size?: number;
  color?: string;
  text?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const PlusButton: React.FC<PlusButtonProps> = ({
  onPress,
  size = 25,
  text = "+",
  color = "#007AFF",
  style,
  textStyle,
}) => {
  const plusButtonStyles = StyleSheet.create({
    button: {
      justifyContent: "center",
      alignItems: "center",
      elevation: 5,
      boxShadow: "0px 2px 3.84px rgba(0, 0, 0, 0.25)", // Shadow for web
      marginVertical: 10,
    },
    plusText: {
      color: "#fff",
      fontSize: size * 0.9, // Adjust font size relative to button size
      fontWeight: "bold",
      textAlign: "center",
    },
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        plusButtonStyles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
        style,
      ]}
      activeOpacity={0.7}
    >
      <Text style={[plusButtonStyles.plusText, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

export default PlusButton;

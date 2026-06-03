import React from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface PlusButtonProps {
  onPress: () => void;
  size?: number;
  color?: string;
  text?: string;
  style?: StyleProp<ViewStyle>;
}

const PlusButton: React.FC<PlusButtonProps> = ({
  onPress,
  size = 25,
  text = "+",
  color = "#007AFF",
  style,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        style,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
      ]}
      activeOpacity={0.7}
    >
      <Text style={styles.plusText}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    boxShadow: "0px 2px 3.84px rgba(0, 0, 0, 0.25)", // Shadow for web
    marginTop: 30,
  },
  plusText: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default PlusButton;

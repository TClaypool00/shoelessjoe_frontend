import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

interface PlusButtonProps {
  onPress: () => void;
  size?: number;
  color?: string;
  text?: string;
}

const PlusButton: React.FC<PlusButtonProps> = ({
  onPress,
  size = 50,
  text = "+",
  color = "#007AFF",
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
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
    elevation: 5, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  plusText: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default PlusButton;

import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";

interface HamburgerMenuProps {
  onPress?: () => void;
}

const HamburgerMenu = ({ onPress }: HamburgerMenuProps) => {
  const isDarkMode: boolean = useColorScheme() === "dark";

  const styles = StyleSheet.create({
    amburgerButton: {
      width: 30,
      height: 25,
      justifyContent: "space-around",
    },
    hamburgerLine: {
      width: 25,
      height: 3,
      backgroundColor: isDarkMode ? "#ffff" : "#0000",
      borderRadius: 2,
    },
  });

  return (
    <TouchableOpacity onPress={onPress} style={styles.amburgerButton}>
      <View style={styles.hamburgerLine} />
      <View style={styles.hamburgerLine} />
      <View style={styles.hamburgerLine} />
    </TouchableOpacity>
  );
};

export default HamburgerMenu;

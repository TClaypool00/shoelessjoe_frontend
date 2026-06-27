import { useAuth } from "@/helpers/context/AuthProvider";
import { NavItem } from "@/models/NavItem";
import { currentStyles } from "@/styles/styles";
import React from "react";
import { Text, TouchableOpacity } from "react-native";


interface NavItemsProps {
  navItems: NavItem[];
  width: number;
  shoesOpen: boolean;
  setShoesOpen: React.Dispatch<React.SetStateAction<boolean>>;
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NavItems = ({ navItems, width }: NavItemsProps) => {
  const styles = currentStyles(width);
  const { logout } = useAuth();

  if (navItems.length > 0) {
    navItems.forEach((item) => {
      if (item.name === "Logout") {
        return (
          <TouchableOpacity style={styles.navButton} onPress={logout}>
            <Text>Logout</Text>
          </TouchableOpacity>
        );
      }
    });
  } else {
    return null;
  }
};

export default NavItems;

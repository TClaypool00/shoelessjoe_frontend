import { useAuth } from "@/helpers/context/AuthProvider";
import { isLargerThanTablet } from "@/helpers/demisionHelper";
import { RootStackParamList } from "@/models/TopTabParamList ";
import { currentStyles } from "@/styles/styles";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HamburgerMenu from "./HamburgerMenu";

const Nav = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { logout } = useAuth();
  const [shoesOpen, setShoesOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const { width } = useWindowDimensions();
  const styles = currentStyles(width);

  const toggleShoes = () => {
    if (shoesOpen) {
      setShoesOpen(false);
    } else {
      setShoesOpen(true);
    }
  };

  const toggleMenu = () => {
    if (menuVisible) {
      setMenuVisible(false);
    } else {
      setMenuVisible(true);
    }
  };

  if (isLargerThanTablet(width)) {
    return (
      <View style={styles.safeArea}>
        <View style={styles.navbar}>
          {/* Brand / Logo */}
          <TouchableOpacity onPress={() => navigation.navigate("index")}>
            <Text style={styles.brandText}>ShoelessJoe</Text>
          </TouchableOpacity>

          {/* Right-alignTouchableOpacityed Navigation Links */}
          <View style={styles.navLinks}>
            <TouchableOpacity style={styles.navButton} onPress={toggleShoes}>
              <Text style={styles.linkText}>Shoes</Text>
            </TouchableOpacity>

            {shoesOpen && (
              <View style={styles.dropdownMenu}>
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => navigation.navigate("shoes/index")}
                >
                  <Text style={styles.dropdownItemText}>My Shoes</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => navigation.navigate("shoes/create")}
                >
                  <Text style={styles.dropdownItemText}>Create Shoes</Text>
                </TouchableOpacity>
              </View>
            )}

            <TouchableOpacity style={styles.navButton} onPress={() => logout()}>
              <Text style={styles.linkText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  } else {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={navStyles.header}>
          <HamburgerMenu onPress={toggleMenu} />
          <Text style={styles.brandText}>ShoelessJoe</Text>
        </View>

        <Modal
          animationType="fade"
          transparent={true}
          visible={menuVisible}
          onRequestClose={toggleMenu}
        >
          {/* Backdrop overlay area closes the menu on click */}
          <TouchableOpacity style={navStyles.modalOverlay} activeOpacity={1}>
            {/* Side Menu Panel */}
            <TouchableOpacity
              style={navStyles.menuPanel}
              activeOpacity={1} /* Prevents clicks on panel from closing menu */
            >
              <SafeAreaView>
                <TouchableOpacity
                  style={[navStyles.menuItem, { flexDirection: "row" }]}
                  onPress={() => {
                    navigation.navigate("index");
                    toggleMenu();
                  }}
                >
                  <Text style={[navStyles.menuItemText, { flex: 1 }]}>
                    Home
                  </Text>
                  <TouchableOpacity onPress={toggleMenu}>
                    <Text style={[navStyles.menuItemText, { flex: 1 }]}>X</Text>
                  </TouchableOpacity>
                </TouchableOpacity>

                <TouchableOpacity
                  style={navStyles.menuItem}
                  onPress={toggleShoes}
                >
                  <Text
                    style={[
                      navStyles.menuItemText,
                      shoesOpen ? { marginBottom: 15 } : null,
                    ]}
                  >
                    Shoes
                  </Text>
                  {shoesOpen && (
                    <>
                      <TouchableOpacity
                        onPress={() => {
                          navigation.navigate("shoes/index");
                          toggleMenu();
                        }}
                      >
                        <Text
                          style={[
                            navStyles.menuItemText,
                            { flex: 1, paddingLeft: 30 },
                          ]}
                        >
                          My Shoes
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        onPress={() => {
                          navigation.navigate("shoes/create");
                          toggleMenu();
                        }}
                      >
                        <Text
                          style={[
                            navStyles.menuItemText,
                            { flex: 1, paddingLeft: 30 },
                          ]}
                        >
                          Create Shoes
                        </Text>
                      </TouchableOpacity>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity style={navStyles.menuItem} onPress={logout}>
                  <Text style={navStyles.menuItemText}>Logout</Text>
                </TouchableOpacity>
              </SafeAreaView>
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      </SafeAreaView>
    );
  }
};

export default Nav;

const navStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  contentText: {
    fontSize: 16,
    color: "#666",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Dim background
    justifyContent: "flex-start",
  },
  menuPanel: {
    width: "70%", // Width of side drawer panel
    height: "100%",
    backgroundColor: "#212529",
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  menuItemText: {
    fontSize: 18,
    color: "#f0f0f0",
  },
  closeBtn: {
    marginTop: 40,
    borderBottomWidth: 0,
  },
});

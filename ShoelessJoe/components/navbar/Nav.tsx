import { useAuth } from "@/helpers/context/AuthProvider";
import { isLargerThanTablet } from "@/helpers/demisionHelper";
import { RootStackParamList } from "@/models/TopTabParamList ";
import { currentStyles } from "@/styles/styles";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React, { useEffect, useRef, useState } from "react";
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HamburgerMenu from "./HamburgerMenu";

const shoeLinks = [
  { label: "My Shoes", route: "shoes/index" as const },
  { label: "Create Shoes", route: "shoes/create" as const },
];
const navLabels = {
  home: "Home",
  shoes: "Shoes",
  logout: "Logout",
} as const;

const Nav = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { logout } = useAuth();
  const [shoesOpen, setShoesOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const { width } = useWindowDimensions();
  const styles = currentStyles(width);
  const navRef = useRef<View>(null);

  useEffect(() => {
    if (Platform.OS !== "web" || !isLargerThanTablet(width) || !shoesOpen) {
      return;
    }

    const handleOutsidePress = (event: PointerEvent) => {
      const navElement = navRef.current as unknown as {
        contains?: (target: EventTarget | null) => boolean;
      } | null;

      if (!navElement?.contains?.(event.target)) {
        setShoesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePress);
    return () =>
      document.removeEventListener("pointerdown", handleOutsidePress);
  }, [shoesOpen, width]);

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

  const navigateHome = () => {
    navigation.navigate("index");
    setMenuVisible(false);
  };
  const navigateToShoe = (route: (typeof shoeLinks)[number]["route"]) => {
    navigation.navigate(route);
    setMenuVisible(false);
  };

  const renderDesktopShoeLinks = () =>
    shoeLinks.map(({ label, route }) => (
      <TouchableOpacity
        key={route}
        style={styles.dropdownItem}
        onPress={() => navigateToShoe(route)}
      >
        <Text style={styles.dropdownItemText}>{label}</Text>
      </TouchableOpacity>
    ));

  const renderMobileShoeLinks = () =>
    shoeLinks.map(({ label, route }) => (
      <TouchableOpacity key={route} onPress={() => navigateToShoe(route)}>
        <Text style={[navStyles.menuItemText, navStyles.subMenuItemText]}>
          {label}
        </Text>
      </TouchableOpacity>
    ));

  if (isLargerThanTablet(width)) {
    return (
      <View ref={navRef} style={styles.safeArea}>
        <View style={styles.navbar}>
          {/* Brand / Logo */}
          <TouchableOpacity onPress={navigateHome}>
            <Text style={styles.brandText}>ShoelessJoe</Text>
          </TouchableOpacity>

          {/* Right-alignTouchableOpacityed Navigation Links */}
          <View style={styles.navLinks}>
            <TouchableOpacity style={styles.navButton} onPress={toggleShoes}>
              <Text style={styles.linkText}>{navLabels.shoes}</Text>
            </TouchableOpacity>

            {shoesOpen && (
              <View style={styles.dropdownMenu}>
                {renderDesktopShoeLinks()}
              </View>
            )}

            <TouchableOpacity style={styles.navButton} onPress={() => logout()}>
              <Text style={styles.linkText}>{navLabels.logout}</Text>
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
                  onPress={navigateHome}
                >
                  <Text style={[navStyles.menuItemText, { flex: 1 }]}>
                    {navLabels.home}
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
                    {navLabels.shoes}
                  </Text>
                  {shoesOpen && renderMobileShoeLinks()}
                </TouchableOpacity>

                <TouchableOpacity style={navStyles.menuItem} onPress={logout}>
                  <Text style={navStyles.menuItemText}>{navLabels.logout}</Text>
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
  subMenuItemText: {
    flex: 1,
    paddingLeft: 30,
  },
  closeBtn: {
    marginTop: 40,
    borderBottomWidth: 0,
  },
});

import { StyleSheet } from "react-native";
import values from "../app.json";

export const mobileStyles = StyleSheet.create({
  button: {
    backgroundColor: "#D45D3F",
    borderRadius: 6,
    alignItems: "center", // Center content horizontally
    justifyContent: "center", // Center content vertically
    elevation: 2,
    boxShadow: "0px 2px 5px rgba(24, 35, 45, 0.16)",
    paddingHorizontal: 18,
    maxWidth: 300,
    width: "100%",
    height: 48,
  },
  input: {
    height: 48,
    borderWidth: 1,
    paddingHorizontal: 14,
    borderRadius: 6,
    marginBottom: 12,
  },
  h1: {
    marginBottom: 16,
    marginTop: 12,
  },
  error: {
    color: "red",
    fontWeight: "bold",
  },
  text: {
    marginHorizontal: 10,
  },
  cotainer: {
    marginHorizontal: 16,
    paddingBottom: 40,
  },
  pageContainer: {},
  centeredDivs: {},
  centeredDivsMarginTop: {
    marginTop: 50,
  },
  dropDown: {
    padding: 10,
    height: 50,
    marginBottom: 20,
  },
  sideBySide: {
    width: "100%",
  },
  sideBySideChild: {},
  secondSideBySideChild: {},
  sideBySideChildText: {},
  alignLeft: {
    alignSelf: "center",
  },
  fullWidth: {
    width: "100%",
  },
  marginBottom: {
    marginBottom: 50,
  },
  showOnlyOnPhones: {
    display: "none",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  modalView: {
    margin: 20,
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: "90%",
    maxWidth: 600,
    height: "90%",
  },
  safeArea: {
    backgroundColor: "#18232D",
    width: "100%",
    maxWidth: values.dimensions.tabletWidth,
  },
  navbar: {
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#18232D",
  },
  brandText: {
    color: "#F2EEE7",
    fontSize: 19,
    fontWeight: "700",
  },
  navLinks: {
    alignItems: "center",
  },
  navButton: {},
  linkText: {
    color: "#D9E0E4",
    fontSize: 16,
  },
  dropdownMenu: {
    borderRadius: 4,
    paddingVertical: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  dropdownRight: {},
  dropdownItem: {
    paddingVertical: 5,
    alignItems: "center",
  },
  dropdownItemText: {
    color: "rgba(255, 255, 255, 0.55)", // Bootstrap dark nav link muted text color
  },
  buttonSpaceLeft: {},
  buttonSpaceRight: {},
});

export const sidewaysPhoneStyles = StyleSheet.create({
  pageContainer: {
    ...mobileStyles.pageContainer,
  },
  dropDown: {
    ...mobileStyles.dropDown,
    marginBottom: 15,
  },
  button: {
    ...mobileStyles.button,
    width: "50%",
  },
  sideBySide: {
    ...mobileStyles.sideBySide,
    flexDirection: "row",
    alignItems: "center",
  },
  sideBySideChild: {
    ...mobileStyles.sideBySideChild,
    flex: 1,
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    width: "40%",
    paddingHorizontal: 20,
  },
  secondSideBySideChild: {
    ...mobileStyles.secondSideBySideChild,
    width: "50%",
  },
  sideBySideChildText: {
    ...mobileStyles.sideBySideChildText,
  },
  alignLeft: {
    ...mobileStyles.alignLeft,
    alignSelf: "flex-start",
  },
  centeredDivs: {
    ...mobileStyles.centeredDivs,
  },
  centeredDivsMarginTop: {
    ...mobileStyles.centeredDivs,
  },
  marginBottom: {
    ...mobileStyles.marginBottom,
  },
  showOnlyOnPhones: {
    ...mobileStyles.showOnlyOnPhones,
  },
  modalContainer: {
    ...mobileStyles.modalContainer,
  },
  modalView: {
    ...mobileStyles.modalView,
  },
  safeArea: {
    ...mobileStyles.safeArea,
  },
  navbar: {
    ...mobileStyles.navbar,
  },
  brandText: {
    ...mobileStyles.brandText,
  },
  navLinks: {
    ...mobileStyles.navLinks,
  },
  navButton: {
    ...mobileStyles.navButton,
  },
  linkText: {
    ...mobileStyles.linkText,
  },
  dropdownMenu: {
    ...mobileStyles.dropdownMenu,
  },
  dropdownRight: {
    ...mobileStyles.dropdownRight,
  },
  dropdownItem: {
    ...mobileStyles.dropdownItem,
  },
  dropdownItemText: {
    ...mobileStyles.dropdownItemText,
  },
  buttonSpaceLeft: {
    ...mobileStyles.buttonSpaceLeft,
    marginLeft: 8,
  },
  buttonSpaceRight: {
    ...mobileStyles.buttonSpaceRight,
    marginRight: 8,
  },
});

export const tabletStyles = StyleSheet.create({
  pageContainer: {
    ...sidewaysPhoneStyles.pageContainer,
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
  },
  dropDown: {
    ...sidewaysPhoneStyles.dropDown,
    height: 40,
  },
  button: {
    ...sidewaysPhoneStyles.button,
  },
  sideBySide: {
    ...sidewaysPhoneStyles.sideBySide,
  },
  sideBySideChild: {
    ...sidewaysPhoneStyles.sideBySideChild,
    width: "25%",
  },
  secondSideBySideChild: {
    ...sidewaysPhoneStyles.secondSideBySideChild,
    width: "60%",
  },
  sideBySideChildText: {
    ...sidewaysPhoneStyles.sideBySideChildText,
    display: "none",
  },
  alignLeft: {
    ...sidewaysPhoneStyles.alignLeft,
  },
  centeredDivs: {
    ...sidewaysPhoneStyles.centeredDivs,
    flex: 1,
    height: 100,
  },
  centeredDivsMarginTop: {
    ...sidewaysPhoneStyles.centeredDivs,
  },
  marginBottom: {
    ...sidewaysPhoneStyles.marginBottom,
  },
  showOnlyOnPhones: {
    ...sidewaysPhoneStyles.showOnlyOnPhones,
    display: "flex",
  },
  modalContainer: {
    ...sidewaysPhoneStyles.modalContainer,
  },
  modalView: {
    ...sidewaysPhoneStyles.modalView,
  },
  safeArea: {
    ...sidewaysPhoneStyles.safeArea,
    paddingHorizontal: 10,
    width: undefined,
    maxWidth: undefined,
    position: "relative",
    zIndex: 1,
  },
  navbar: {
    ...sidewaysPhoneStyles.navbar,
    height: 56,
    flexDirection: "row",
  },
  brandText: {
    ...sidewaysPhoneStyles.brandText,
  },
  navLinks: {
    ...sidewaysPhoneStyles.navLinks,
    flexDirection: "row",
    position: "relative",
  },
  navButton: {
    ...sidewaysPhoneStyles.navButton,
    marginLeft: 15,
  },
  linkText: {
    ...sidewaysPhoneStyles.linkText,
  },
  dropdownMenu: {
    ...sidewaysPhoneStyles.dropdownMenu,
    position: "absolute",
    top: 40, // Places the dropdown directly beneath the link trigger
    left: 8,
    elevation: 5, // Adds elevation for depth layering on Android
    zIndex: 2000,
    width: 140,
    backgroundColor: "#ffffff",
  },
  dropdownRight: {
    ...sidewaysPhoneStyles.dropdownRight,
    left: "auto",
    right: 0, // Aligns right-side menus neatly to prevent screen overflow
  },
  dropdownItem: {
    ...sidewaysPhoneStyles.dropdownItem,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignSelf: undefined,
  },
  dropdownItemText: {
    ...sidewaysPhoneStyles.dropdownItemText,
    color: undefined,
  },
  buttonSpaceLeft: {
    ...sidewaysPhoneStyles.buttonSpaceLeft,
  },
  buttonSpaceRight: {
    ...sidewaysPhoneStyles.buttonSpaceRight,
  },
});

export const desktopStyles = StyleSheet.create({
  pageContainer: {
    ...tabletStyles.pageContainer,
    maxWidth: 900,
    alignSelf: "center",
    width: "100%",
  },
  dropDown: {
    ...tabletStyles.dropDown,
  },
  button: {
    ...tabletStyles.button,
  },
  sideBySide: {
    ...tabletStyles.sideBySide,
  },
  sideBySideChild: {
    ...tabletStyles.sideBySideChild,
    width: "20%",
  },
  secondSideBySideChild: {
    ...tabletStyles.secondSideBySideChild,
  },
  sideBySideChildText: {
    ...tabletStyles.sideBySideChildText,
  },
  alignLeft: {
    ...tabletStyles.alignLeft,
  },
  centeredDivs: {
    ...tabletStyles.centeredDivs,
  },
  centeredDivsMarginTop: {
    ...tabletStyles.centeredDivs,
  },
  marginBottom: {
    ...tabletStyles.marginBottom,
  },
  showOnlyOnPhones: {
    ...tabletStyles.showOnlyOnPhones,
  },
  modalContainer: {
    ...tabletStyles.modalContainer,
  },
  modalView: {
    ...tabletStyles.modalView,
  },
  safeArea: {
    ...tabletStyles.safeArea,
  },
  navbar: {
    ...tabletStyles.navbar,
  },
  brandText: {
    ...tabletStyles.brandText,
  },
  navLinks: {
    ...tabletStyles.navLinks,
  },
  navButton: {
    ...tabletStyles.navButton,
  },
  linkText: {
    ...tabletStyles.linkText,
  },
  dropdownMenu: {
    ...tabletStyles.dropdownMenu,
  },
  dropdownRight: {
    ...tabletStyles.dropdownRight,
  },
  dropdownItem: {
    ...tabletStyles.dropdownItem,
  },
  dropdownItemText: {
    ...tabletStyles.dropdownItemText,
  },
  buttonSpaceLeft: {
    ...tabletStyles.buttonSpaceLeft,
  },
  buttonSpaceRight: {
    ...tabletStyles.buttonSpaceRight,
  },
});

export const currentStyles = (width: number) => {
  if (width < values.dimensions.sideways) {
    return mobileStyles;
  } else if (width < values.dimensions.tabletWidth) {
    return sidewaysPhoneStyles;
  } else if (width < values.dimensions.desktopWidth) {
    return tabletStyles;
  }
  return desktopStyles;
};

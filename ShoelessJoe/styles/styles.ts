import { StyleSheet } from "react-native";
import values from "../app.json";

export const mobileStyles = StyleSheet.create({
  button: {
    backgroundColor: "#007AFF", // Button color
    borderRadius: 8,
    alignItems: "center", // Center content horizontally
    justifyContent: "center", // Center content vertically
    elevation: 3,
    boxShadow: "0px 2px 3.84px rgba(0, 0, 0, 0.25)",
    padding: 10,
    maxWidth: 300,
    width: "100%",
    height: 60,
  },
  input: {
    height: 40,
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
  },
  h1: {
    textAlign: "center",
    marginBottom: 20,
    marginTop: 20,
  },
  error: {
    color: "red",
    fontWeight: "bold",
  },
  text: {
    marginHorizontal: 10,
  },
  cotainer: {
    marginHorizontal: 20,
  },
  pageContainer: {},
  centeredDivs: {},
  centeredDivsMarginTop: {
    marginTop: 50,
  },
  dropDown: {
    marginHorizontal: 10,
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
    width: "50%",
  },
  secondSideBySideChild: {
    ...mobileStyles.secondSideBySideChild,
    width: "50%",
  },
  sideBySideChildText: {
    ...mobileStyles.sideBySideChildText,
    display: "none",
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
    display: "flex",
  },
});

export const tabletStyles = StyleSheet.create({
  pageContainer: {
    ...sidewaysPhoneStyles.pageContainer,
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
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
  },
});

export const desktopStyles = StyleSheet.create({
  pageContainer: {
    ...tabletStyles.pageContainer,
    paddingHorizontal: 150,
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

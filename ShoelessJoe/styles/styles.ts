import { StyleSheet } from "react-native";
import values from "../app.json";

export const mobileStyles = StyleSheet.create({
  button: {
    backgroundColor: "#007AFF", // Button color
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: "center", // Center content horizontally
    justifyContent: "center", // Center content vertically
    elevation: 3,
    boxShadow: "0px 2px 3.84px rgba(0, 0, 0, 0.25)",
    marginTop: 30,
    padding: 10,
    maxWidth: 300,
    width: "100%",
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
  pageContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  centeredDivs: {
    flex: 1,
    height: 100,
    backgroundColor: "transparent",
  },
  dropDown: {
    marginHorizontal: 10,
    padding: 10,
    height: 50,
    marginBottom: 20,
  },
});

export const desktopStyles = StyleSheet.create({
  dropDown: {
    ...mobileStyles.dropDown,
    height: 40,
    marginBottom: 15,
  },
  button: {
    ...mobileStyles.button,
    width: "50%",
  },
});

export const currentStyles = (width: number) => {
  if (width < values.dimensions.desktopWidth) {
    return mobileStyles;
  }
  return desktopStyles;
};

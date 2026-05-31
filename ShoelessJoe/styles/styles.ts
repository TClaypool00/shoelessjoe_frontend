import { StyleSheet } from "react-native";

export const globalStyles = StyleSheet.create({
  button: {
    backgroundColor: "#007AFF", // Button color
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: "center", // Center content horizontally
    justifyContent: "center", // Center content vertically
    elevation: 3, // Shadow for Android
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
});

import { Slot } from "expo-router";
import AuthProvider from "../helpers/context/AuthProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}

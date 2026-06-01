import { useAuth } from "@/helpers/context/AuthProvider";
import { Redirect, Stack } from "expo-router";

export default function UnauthenticatedLayout() {
  const { token } = useAuth();

  if (token) {
    return <Redirect href="/" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="register" options={{ title: "Register" }} />
    </Stack>
  );
}

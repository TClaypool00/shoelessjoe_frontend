import { useAuth } from "@/helpers/context/AuthProvider";
import { Redirect, Stack } from "expo-router";

export default function AppLayout() {
  const { token } = useAuth();

  if (!token) {
    return <Redirect href="/register" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Home" }} />
    </Stack>
  );
}

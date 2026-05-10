import { Redirect, Stack } from "expo-router";
import { useAuth } from "../context/AuthProvider";

export default function UnauthorizedLayout() {
  const { token } = useAuth();

  if (token) {
    return <Redirect href="/" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      <Stack.Screen name="(unauthorized)" options={{ headerShown: false }} />
    </Stack>
  );
}

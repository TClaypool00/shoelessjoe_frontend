import Button from "@/components/Button";
import { Redirect, Stack, useNavigation } from "expo-router";
import { useEffect } from "react";
import { StyleSheet } from "react-native";
import { useAuth } from "../context/AuthProvider";

export default function AuthLayout() {
  const { token, logout } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          buttonStyles={styles.button}
          onPress={() => logout()}
          buttonText="Logout"
        />
      ),
    });
  }, [logout, navigation]);

  if (!token) {
    return <Redirect href="/register" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="(auth)"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false, headerBackButtonDisplayMode: "minimal" }}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  button: {
    marginRight: 20,
  },
});

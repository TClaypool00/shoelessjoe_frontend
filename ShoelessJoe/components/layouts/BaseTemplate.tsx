import Button from "@/components/Button";
import { Redirect, Stack, useNavigation } from "expo-router";
import { useEffect } from "react";
import { StyleSheet } from "react-native";

interface BaseLayoutProps {
  readonly stackName: string;
  readonly children?: React.ReactNode;
  readonly token: string | null;
  readonly logout: () => void;
}

export default function BaseLayout({
  stackName,
  token,
  logout,
  children,
}: BaseLayoutProps) {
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
        name={`${stackName}`}
        options={{
          headerShown: false,
        }}
      />
      {children}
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

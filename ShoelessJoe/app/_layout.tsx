import { createNativeStackNavigator } from "@react-navigation/native-stack";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { Button, View } from "react-native";
import values from "../app.json";
import HomeScreen from "./(tabs)";
import RegisterScreen from "./(tabs)/register";
import AuthProvider, { useAuth } from "./context/AuthProvider";

export const unstable_settings = {
  anchor: "(tabs)",
};

function RootLayoutContent() {
  const { token, logout } = useAuth();
  const Stack = createNativeStackNavigator();
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);
  const [okMessage, setOKMessage] = useState(values.emptyString);
  const errorsRef = useRef<View | null>(null);
  const okMessageRef = useRef<View | null>(null);

  return (
    <Stack.Navigator initialRouteName="register">
      {token ? (
        <Stack.Screen
          name="home"
          component={HomeScreen}
          options={{
            headerRight: () => (
              <Button title="Logout" color="#f00" onPress={() => logout()} />
            ),
          }}
        />
      ) : (
        <Stack.Screen name="register" component={RegisterScreen} />
      )}
    </Stack.Navigator>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <RootLayoutContent />
      </ThemeProvider>
    </AuthProvider>
  );
}

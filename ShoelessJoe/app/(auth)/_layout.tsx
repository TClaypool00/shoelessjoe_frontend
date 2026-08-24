import { useAuth } from "@/helpers/context/AuthProvider";
import { RootStackParamList } from "@/models/TopTabParamList ";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Redirect } from "expo-router";
import Index from "./index";
import PurchaseDetailsScreen from "./purchases/details";
import ShoesScreen from "./shoes";
import CreateScreen from "./shoes/create";
import ShoeDetailsScreen from "./shoes/details";

export default function AppLayout() {
  const { token, isReady } = useAuth();
  const Stack = createNativeStackNavigator<RootStackParamList>();

  if (!isReady) {
    return null;
  }

  if (!token) {
    return <Redirect href="/register" />;
  }

  return (
    <Stack.Navigator
      initialRouteName="index"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="index"
        component={Index}
        options={{ title: "Home" }}
      />
      <Stack.Screen
        name="shoes/create"
        component={CreateScreen}
        options={{ title: "Create Shoe(s)" }}
      />
      <Stack.Screen
        name="shoes/index"
        component={ShoesScreen}
        options={{ title: "My Shoes" }}
      />

      <Stack.Screen
        name="shoes/details"
        component={ShoeDetailsScreen}
        options={{ title: "Shoe Details" }}
      />

      <Stack.Screen
        name="purchases/details"
        component={PurchaseDetailsScreen}
        options={{ title: "Purchase Details" }}
      />
    </Stack.Navigator>
  );
}

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ScrollView } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView>
      <ThemedView>
        <ThemedText>Home Page</ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

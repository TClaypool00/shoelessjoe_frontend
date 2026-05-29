import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import ThemedLink from "@/components/ThemedLink";
import { ScrollView } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView>
      <ThemedView>
        <ThemedText>Home Page</ThemedText>
        <ThemedLink link={"/shoes/create"}>Create shoe</ThemedLink>
      </ThemedView>
    </ScrollView>
  );
}

import { globalStyles } from "@/styles/styles";
import { BaseElementProps } from "@/types/BaseElementProps";
import { StyleSheet } from "react-native";
import { ThemedText } from "./themed-text";
import ThemedView from "./ThemedView";

function ErrorList({ errors }: BaseElementProps) {
  if (errors && errors.length > 0) {
    return (
      <ThemedView style={styles.container}>
        {errors.map((item) => (
          <ThemedView key={item} style={styles.listItem}>
            <ThemedText style={[styles.bullet, globalStyles.error]}>
              {"\u2022"}
            </ThemedText>
            <ThemedText style={[styles.text, globalStyles.error]}>
              {item}
            </ThemedText>
          </ThemedView>
        ))}
      </ThemedView>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  listItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 5 },
  bullet: { marginRight: 10 },
  text: { flex: 1 },
});

export default ErrorList;

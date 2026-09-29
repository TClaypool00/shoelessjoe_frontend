import { mobileStyles } from "@/styles/styles";
import { BaseElementProps } from "@/types/BaseElementProps";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";

function ErrorList({ errors }: BaseElementProps) {
  if (errors) {
    if (errors.length === 1) {
      return (
        <View style={styles.container}>
          <ThemedText style={mobileStyles.error}>{errors[0]}</ThemedText>
        </View>
      );
    } else if (errors.length > 0) {
      return (
        <View style={styles.container}>
          {errors.map((item) => (
            <View key={item} style={styles.listItem}>
              <ThemedText style={[styles.bullet, mobileStyles.error]}>
                {"\u2022"}
              </ThemedText>
              <ThemedText style={[styles.text, mobileStyles.error]}>
                {item}
              </ThemedText>
            </View>
          ))}
        </View>
      );
    }
  }
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  listItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: 5 },
  bullet: { marginRight: 10 },
  text: { flex: 1 },
});

export default ErrorList;

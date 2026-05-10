import { useTheme } from "@react-navigation/native";
import { forwardRef } from "react";
import { View, ViewProps } from "react-native";

const ThemedView = forwardRef<View, ViewProps>((props, ref) => {
  const { colors } = useTheme();

  return (
    <View
      {...props}
      ref={ref}
      style={[{ backgroundColor: colors.background }, props.style]}
    />
  );
});

ThemedView.displayName = "ThemedView";

export default ThemedView;

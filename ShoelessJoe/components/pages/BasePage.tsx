import { useAuth } from "@/helpers/context/AuthProvider";
import { mobileStyles } from "@/styles/styles";
import { ScrollView, StyleProp, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ErrorList from "../ErrorList";
import OKMessage from "../OKMessage";
import { ThemedText } from "../themed-text";

interface BasePageProps {
  readonly header?: string;
  readonly children?: React.ReactNode;
  readonly scrollViewRef?: React.RefObject<ScrollView | null>;
  readonly style?: StyleProp<ViewStyle>;
}

const BasePage = ({
  header,
  children,
  scrollViewRef,
  style,
}: BasePageProps) => {
  const { errors, okMessage } = useAuth();

  return (
    <ScrollView style={[style, mobileStyles.cotainer]} ref={scrollViewRef}>
      <SafeAreaView>
        <ErrorList errors={errors} />
        <OKMessage message={okMessage} />
        {header && (
          <ThemedText type="title" style={mobileStyles.h1}>
            {header}
          </ThemedText>
        )}
        {children}
      </SafeAreaView>
    </ScrollView>
  );
};

export default BasePage;

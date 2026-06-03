import { useAuth } from "@/helpers/context/AuthProvider";
import { desktopStyles, mobileStyles } from "@/styles/styles";
import { ScrollView, StyleProp, View, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../Button";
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
  const { errors, okMessage, logout, token } = useAuth();

  return (
    <ScrollView style={[style, mobileStyles.cotainer]} ref={scrollViewRef}>
      <SafeAreaView>
        <View style={desktopStyles.sideBySide}>
          {header && (
            <ThemedText type="title" style={mobileStyles.h1}>
              {header}
            </ThemedText>
          )}
          {token && (
            <Button
              buttonStyles={{
                alignSelf: "flex-end",
                width: 100,
                height: 40,
              }}
              buttonText="Logout"
              onPress={logout}
            />
          )}
        </View>
        <ErrorList errors={errors} />
        <OKMessage message={okMessage} />
        {children}
      </SafeAreaView>
    </ScrollView>
  );
};

export default BasePage;

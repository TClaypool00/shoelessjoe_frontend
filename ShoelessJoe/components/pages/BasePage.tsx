import { useAuth } from "@/app/context/AuthProvider";
import { globalStyles } from "@/styles/styles";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ErrorList from "../ErrorList";
import OKMessage from "../OKMessage";
import { ThemedText } from "../themed-text";

interface BasePageProps {
  readonly header: string;
  readonly children?: React.ReactNode;
  readonly scrollViewRef?: React.RefObject<ScrollView | null>;
}

const BasePage = ({ header, children, scrollViewRef }: BasePageProps) => {
  const { errors, okMessage } = useAuth();

  return (
    <ScrollView>
      <SafeAreaView>
        <ErrorList errors={errors} />
        <OKMessage message={okMessage} />
        <ThemedText type="title" style={globalStyles.h1}>
          {header}
        </ThemedText>
        {children}
      </SafeAreaView>
    </ScrollView>
  );
};

export default BasePage;

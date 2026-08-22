import { mobileStyles } from "@/styles/styles";
import { MessageProps } from "@/types/MessageProps";
import { ThemedText } from "./themed-text";

function ErrorMessage({ message, styles }: MessageProps) {
  return (
    <ThemedText style={[mobileStyles.error, { paddingBottom: 20 }, styles]}>
      {message}
    </ThemedText>
  );
}

export default ErrorMessage;

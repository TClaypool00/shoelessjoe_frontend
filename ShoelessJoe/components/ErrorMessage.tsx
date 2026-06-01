import { mobileStyles } from "@/styles/styles";
import { MessageProps } from "@/types/MessageProps";
import { ThemedText } from "./themed-text";

function ErrorMessage({ message }: MessageProps) {
  return (
    <ThemedText style={[mobileStyles.error, { paddingBottom: 20 }]}>
      {message}
    </ThemedText>
  );
}

export default ErrorMessage;

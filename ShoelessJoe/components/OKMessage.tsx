import { MessageProps } from "@/types/MessageProps";
import values from "../app.json";
import { ThemedText } from "./themed-text";

function OKMessage({ message }: MessageProps) {
  if (message && message !== values.emptyString) {
    return (
      <ThemedText style={{ fontWeight: "bold", color: "green" }}>
        {message}
      </ThemedText>
    );
  }

  return null;
}

export default OKMessage;

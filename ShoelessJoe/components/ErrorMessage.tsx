import { ThemedText } from "./themed-text";

interface ErrorMessageProps {
  readonly message: string | undefined;
}

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <ThemedText style={{ color: "red", fontWeight: "bold", paddingBottom: 20 }}>
      {message}
    </ThemedText>
  );
}

export default ErrorMessage;

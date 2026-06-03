import { StyleProp, TextStyle } from "react-native";

interface MessageProps {
  readonly message: string | undefined;
  readonly styles?: StyleProp<TextStyle>;
}

export type { MessageProps };


import React from "react";
import { View } from "react-native";

interface BaseElementProps {
  readonly errors?: string[] | null;
  readonly setErrors?: React.Dispatch<React.SetStateAction<string[]>>;
  readonly errorRef?: React.RefObject<View | null>;
  readonly OKMessageRef?: React.RefObject<View | null>;
  readonly okMessage?: string;
  readonly setOKMessage?: React.Dispatch<React.SetStateAction<string>>;
}

export type { BaseElementProps };


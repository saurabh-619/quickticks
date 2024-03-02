import { ImageStyle, TextStyle, ViewStyle } from "react-native";

export type ObjectKeys<T> = {
  [K in keyof T]: string;
};

export type CustomStyle = ViewStyle | TextStyle | ImageStyle;

export type NotRequiredString = string | null;

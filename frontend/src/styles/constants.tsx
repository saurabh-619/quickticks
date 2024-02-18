import { COLORS } from "@theme/colors";
import { StatusBarProps } from "expo-status-bar";

export const appStyleConstants = {
  bgColor: COLORS.neutral.default,
  accentColor: COLORS.brand,
  baseSize: 8,
};

export const statusBarStyleProps: StatusBarProps = {
  animated: true,
  backgroundColor: COLORS.neutral.default,
  style: "inverted",
};

import { COLORS } from "@theme/colors";
import { StatusBarProps } from "expo-status-bar";

export const appStyleConstants = {
  bgColor: COLORS.neutral.default,
  baseSize: 8,
};

export const getUISize = (x: number) => appStyleConstants.baseSize * x;

export const statusBarStyleProps: StatusBarProps = {
  animated: true,
  backgroundColor: COLORS.neutral.default,
  style: "inverted",
};

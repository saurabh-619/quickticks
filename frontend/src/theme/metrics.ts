import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const metrics = {
  screenWidth: Math.min(width, height),
  screenHeight: Math.max(width, height),
};

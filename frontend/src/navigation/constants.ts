import { DarkTheme, Theme } from "@react-navigation/native";
import { StackNavigationOptions } from "@react-navigation/stack";
import { appStyleConstants } from "@styles";

export const navigationContainerTheme: Theme = {
  dark: true,
  colors: {
    ...DarkTheme.colors,
    background: appStyleConstants.bgColor,
  },
};

export const rootScreenOptions: StackNavigationOptions = {
  headerShown: false,
  presentation: "modal",
};

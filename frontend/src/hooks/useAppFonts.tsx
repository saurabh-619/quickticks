import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useCallback } from "react";

SplashScreen.preventAutoHideAsync();

export function useAppFonts() {
  const [fontsLoaded, fontError] = useFonts({
    InterRegular: require("../../assets/fonts/Inter/Regular.ttf"),
    InterMedium: require("../../assets/fonts/Inter/Medium.ttf"),
    InterSemiBold: require("../../assets/fonts/Inter/SemiBold.ttf"),
    InterBold: require("../../assets/fonts/Inter/Bold.ttf"),
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded && !fontError) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  return { fontsLoaded, fontError, onLayoutRootView };
}

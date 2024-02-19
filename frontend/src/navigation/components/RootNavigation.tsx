import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppFonts } from "../../hooks/useAppFonts";
import { HomeScreen, WelcomeScreen } from "../../screens";
import { navigationContainerTheme, rootScreenOptions } from "../constants";
import { RootStackParamList } from "../types";

const RootStack = createStackNavigator<RootStackParamList>();

const RootNavigation = () => {
  const { fontsLoaded, fontError, onLayoutRootView } = useAppFonts();

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaView style={styles.navHack} onLayout={onLayoutRootView}>
      <NavigationContainer theme={navigationContainerTheme}>
        <RootStack.Navigator
          initialRouteName="WELCOME"
          screenOptions={rootScreenOptions}
        >
          <RootStack.Screen name="WELCOME" component={WelcomeScreen} />
          <RootStack.Screen name="HOME" component={HomeScreen} />
        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

export default RootNavigation;

const styles = StyleSheet.create({
  navHack: {
    flex: 1, // RootNavigation wrapped with View won't work without this
  },
});

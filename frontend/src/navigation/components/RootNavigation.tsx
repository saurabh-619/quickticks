import { DayProvider, ToastProvider } from "@context";
import { useAppFonts, useAppSettings } from "@hooks";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import {
  AddTodoScreen,
  DescriptionScreen,
  DetailsScreen,
  EditTodoScreen,
  HomeScreen,
  WelcomeScreen,
} from "@screens";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { navigationContainerTheme, rootScreenOptions } from "../constants";
import { RootStackParamList } from "../types";
import Toast from "@components/molecules/Toast";

const RootStack = createStackNavigator<RootStackParamList>();

const RootNavigation = () => {
  const { appSettings, appSettingsLoading } = useAppSettings();
  const { fontsLoaded, fontError, onLayoutRootView } = useAppFonts();

  if ((!fontsLoaded && !fontError) || appSettingsLoading) {
    return null;
  }

  return (
    <ToastProvider>
      <DayProvider>
        <SafeAreaView style={styles.navHack} onLayout={onLayoutRootView}>
          <NavigationContainer theme={navigationContainerTheme}>
            <RootStack.Navigator
              initialRouteName={
                appSettings?.welcomeScreenViewed ? "HOME" : "WELCOME"
              }
              screenOptions={rootScreenOptions}
            >
              <RootStack.Screen name="WELCOME" component={WelcomeScreen} />
              <RootStack.Screen name="HOME" component={HomeScreen} />
              <RootStack.Screen name="ADD_TODO" component={AddTodoScreen} />
              <RootStack.Screen
                name="DESCRIPTION"
                component={DescriptionScreen}
              />
              <RootStack.Screen name="DETAILS" component={DetailsScreen} />
              <RootStack.Screen name="EDIT_TODO" component={EditTodoScreen} />
            </RootStack.Navigator>
            <Toast />
          </NavigationContainer>
        </SafeAreaView>
      </DayProvider>
    </ToastProvider>
  );
};

export default RootNavigation;

const styles = StyleSheet.create({
  navHack: {
    flex: 1, // RootNavigation wrapped with View won't work without this
  },
});

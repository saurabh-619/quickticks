import { RootNavigation } from "@navigation";
import { statusBarStyleProps } from "@styles";
import { StatusBar } from "expo-status-bar";
import React from "react";
import "react-native-gesture-handler"; // required for Stack nav

export default function App() {
  return (
    <React.Fragment>
      <RootNavigation />
      <StatusBar {...statusBarStyleProps} />
    </React.Fragment>
  );
}

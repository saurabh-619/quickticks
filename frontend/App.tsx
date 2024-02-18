import "react-native-gesture-handler"; // required for Stack nav
import { RootNavigation } from "./src/navigation";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { statusBarStyleProps } from "@styles";

export default function App() {
  return (
    <React.Fragment>
      <RootNavigation />
      <StatusBar {...statusBarStyleProps} />
    </React.Fragment>
  );
}

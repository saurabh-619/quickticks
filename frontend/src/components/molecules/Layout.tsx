import { appStyleConstants, getUISize } from "@styles";
import React from "react";
import { StyleSheet, View } from "react-native";

interface LayoutProps {
  children?: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return <View style={styles.container}>{children}</View>;
};

export default Layout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: getUISize(3),
    paddingTop: getUISize(3),
    paddingBottom: getUISize(3.5),
    backgroundColor: appStyleConstants.bgColor,
  },
});

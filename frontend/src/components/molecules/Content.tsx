import { getUISize } from "@styles";
import { CustomStyle } from "@utils";
import React from "react";
import { StyleSheet, View } from "react-native";

interface ContentProps {
  children?: React.ReactNode;
  style?: CustomStyle;
}

const Content: React.FC<ContentProps> = ({ children, style }) => {
  return <View style={[styles.content, style]}>{children}</View>;
};

export default Content;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    marginBottom: getUISize(1),
  },
});

import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { getUISize } from "@styles";
import { CustomStyle } from "@utils";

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

import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { getUISize } from "@styles";

interface ContentProps {
  children?: React.ReactNode;
}

const Content: React.FC<ContentProps> = ({ children }) => {
  return <View style={styles.content}>{children}</View>;
};

export default Content;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    marginBottom: getUISize(1),
  },
});

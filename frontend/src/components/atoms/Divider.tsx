import { COLORS } from "@theme";
import { CustomStyle } from "@utils";
import React from "react";
import { StyleSheet, View } from "react-native";

interface DividerProps {
  style?: CustomStyle;
}

const Divider: React.FC<DividerProps> = ({ style }) => {
  return <View style={[styles.divider, style]}></View>;
};

export default Divider;

const styles = StyleSheet.create({
  divider: {
    height: 3,
    backgroundColor: COLORS.neutral[800],
    borderRadius: 100,
  },
});

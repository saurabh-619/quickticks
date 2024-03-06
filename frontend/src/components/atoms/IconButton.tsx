import { StyleSheet, View } from "react-native";
import React from "react";
import { COLORS, metrics } from "@theme";
import { getUISize } from "@styles";
import ScalableTouchView from "./animations/ScalableTouchView";

interface IconButtonProps {
  onPress?: any;
  children?: React.ReactNode;
}

const IconButton: React.FC<IconButtonProps> = ({ onPress, children }) => {
  return (
    <ScalableTouchView style={styles.bg} onPress={onPress}>
      {children}
    </ScalableTouchView>
  );
};

export default IconButton;

const styles = StyleSheet.create({
  bg: {
    backgroundColor: COLORS.neutral[800],
    borderRadius: metrics.screenHeight,
    padding: getUISize(1.25),
  },
});

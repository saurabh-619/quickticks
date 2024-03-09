import { getUISize } from "@styles";
import { COLORS, metrics } from "@theme";
import React from "react";
import { StyleSheet } from "react-native";
import { ScalableTouchView } from "./animations";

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

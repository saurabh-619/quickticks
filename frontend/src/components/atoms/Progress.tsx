import { getUISize } from "@styles";
import { COLORS } from "@theme";
import { CustomStyle } from "@utils/types";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from "react-native-reanimated";

interface ProgressProps {
  value?: number;
  style?: CustomStyle;
}

const Progress: React.FC<ProgressProps> = ({ value = 0.0, style }) => {
  const animatedWidth = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value}%`,
  }));

  useEffect(() => {
    animatedWidth.value = withTiming(value * 100, {
      duration: 1500,
    });
  }, []);

  return (
    <View style={[styles.basic, styles.bg, style]}>
      <Animated.View
        style={[styles.basic, styles.progress, animatedStyle]}
      ></Animated.View>
    </View>
  );
};

export default Progress;

const styles = StyleSheet.create({
  basic: {
    height: getUISize(1),
    borderRadius: getUISize(1),
  },
  bg: {
    backgroundColor: COLORS.neutral[800],
  },
  progress: {
    backgroundColor: COLORS.brand,
  },
});

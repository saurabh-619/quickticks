import { getUISize } from "@styles";
import React, { useEffect } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface AppSwitchProps {
  value: boolean;
  onChange: (newValue: boolean) => void;
  activeTrackColor: string;
  inActiveTrackColor: string;
  thumbColor?: string;
}

const AppSwitch: React.FC<AppSwitchProps> = ({
  value,
  onChange,
  activeTrackColor,
  inActiveTrackColor,
  thumbColor,
}) => {
  const switchTranslate = useSharedValue(value ? 13 : 0);

  useEffect(() => {
    if (value) {
      switchTranslate.value = withSpring(13, {
        mass: 1,
        damping: 15,
        stiffness: 120,
        overshootClamping: false,
        restSpeedThreshold: 0.001,
        restDisplacementThreshold: 0.001,
      });
    } else {
      switchTranslate.value = withSpring(0, {
        mass: 1,
        damping: 15,
        stiffness: 120,
        overshootClamping: false,
        restSpeedThreshold: 0.001,
        restDisplacementThreshold: 0.001,
      });
    }
  }, [value]);

  const interpolateBackgroundColor = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      switchTranslate.value,
      [0, 13],
      [inActiveTrackColor, activeTrackColor]
    ),
  }));

  const memoizedOnSwitchPressCallback = React.useCallback(() => {
    onChange(!value);
  }, [onChange, value]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: switchTranslate.value }],
  }));

  return (
    <Pressable onPress={memoizedOnSwitchPressCallback}>
      <Animated.View
        style={[styles.containerStyle, interpolateBackgroundColor]}
      >
        <Animated.View
          style={[
            styles.circleStyle,
            { backgroundColor: thumbColor },
            animatedStyle,
            styles.shadowValue,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  circleStyle: {
    width: getUISize(2),
    height: getUISize(2),
    borderRadius: getUISize(2),
  },
  containerStyle: {
    width: getUISize(4),
    paddingVertical: 2,
    paddingHorizontal: 2,
    borderRadius: 36.5,
  },
  shadowValue: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
});

export default AppSwitch;

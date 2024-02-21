import { CustomStyle } from "@utils/types";
import React from "react";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from "react-native-reanimated";

interface ScalableTouchViewProps {
  animatedScale?: number;
  animatedOpacity?: number;
  delay?: number;
  delayPressOut?: number;
  children?: React.ReactNode;
}

const ScalableTouchView: React.FC<ScalableTouchViewProps> = ({
  animatedScale = 0.98,
  animatedOpacity = 0.9,
  delay = 0,
  delayPressOut = 150,
  children,
}) => {
  const scaleAndOpacity = useSharedValue({ scale: 1, opacity: 1 });

  const handlePressIn = () => {
    scaleAndOpacity.value = withDelay(
      delay,
      withSpring(
        { scale: animatedScale, opacity: animatedOpacity },
        { damping: 3 }
      )
    );
  };

  const handlePressOut = () => {
    scaleAndOpacity.value = withSpring({ scale: 1, opacity: 1 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleAndOpacity.value.scale }],
    opacity: scaleAndOpacity.value.opacity,
  }));

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      delayPressOut={delayPressOut}
    >
      <Animated.View style={animatedStyle}>{children}</Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default ScalableTouchView;

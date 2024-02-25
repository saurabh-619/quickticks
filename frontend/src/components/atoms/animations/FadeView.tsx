import { CustomStyle } from "@utils";
import React, { useEffect } from "react";
import Animated, {
  EntryExitAnimationFunction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

type FADEDIRECTIONS = "X" | "Y";

interface FadeViewProps {
  initialOffset?: number;
  finalOffset?: number;
  duration?: number;
  delay?: number;
  dir?: FADEDIRECTIONS;
  style?: CustomStyle;
  exiting?: EntryExitAnimationFunction;
  children?: React.ReactNode;
}

const FadeView: React.FC<FadeViewProps> = ({
  initialOffset = 30,
  finalOffset = 0,
  delay = 0,
  duration = 1000,
  dir = "Y",
  style,
  exiting,
  children,
}) => {
  const offsetAndOpacity = useSharedValue({
    offset: initialOffset,
    opacity: 0,
  });

  const animatedStyles = useAnimatedStyle(() => ({
    opacity: offsetAndOpacity.value.opacity,
    transform: [
      dir === "X"
        ? { translateX: offsetAndOpacity.value.offset }
        : { translateY: offsetAndOpacity.value.offset },
    ],
  }));

  useEffect(() => {
    offsetAndOpacity.value = withDelay(
      delay,
      withTiming(
        {
          offset: finalOffset,
          opacity: 1,
        },
        { duration }
      )
    );
  }, []);

  return (
    <Animated.View style={[style, animatedStyles]} exiting={exiting}>
      {children}
    </Animated.View>
  );
};

export default FadeView;

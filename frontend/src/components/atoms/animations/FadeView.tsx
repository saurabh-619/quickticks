import { CustomStyle } from "@utils/types";
import React, { useEffect, useMemo } from "react";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

enum FADEDIRECTIONS {
  X = "X",
  Y = "Y",
}

interface FadeViewProps {
  initialOffset?: number;
  finalOffset?: number;
  duration?: number;
  delay?: number;
  dir?: FADEDIRECTIONS;
  style?: CustomStyle;
  children?: React.ReactNode;
}

const FadeView: React.FC<FadeViewProps> = ({
  initialOffset = 30,
  finalOffset = 0,
  delay = 0,
  duration = 1000,
  dir = FADEDIRECTIONS.Y,
  style,
  children,
}) => {
  const offsetAndOpacity = useSharedValue({
    offset: initialOffset,
    opacity: 0,
  });

  const animatedStyles = useAnimatedStyle(() => ({
    opacity: offsetAndOpacity.value.opacity,
    transform: [
      dir === FADEDIRECTIONS.X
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
    <Animated.View style={[style, animatedStyles]}>{children}</Animated.View>
  );
};

export default FadeView;

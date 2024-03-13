import { CustomStyle } from "@utils";
import React from "react";
import { TouchableOpacity, TouchableWithoutFeedback } from "react-native";
import { TouchableOpacityProps } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from "react-native-reanimated";

interface ScalableTouchViewProps extends TouchableOpacityProps {
  animatedScale?: number;
  animatedOpacity?: number;
  delay?: number;
  onPress: any;
  delayPressOut?: number;
  style?: CustomStyle | CustomStyle[];
  children?: React.ReactNode;
  withoutOpacity?: boolean;
}

const ScalableTouchView: React.FC<ScalableTouchViewProps> = ({
  animatedScale = 0.98,
  animatedOpacity = 0.9,
  delay = 0,
  delayPressOut = 150,
  onPress,
  style,
  children,
  withoutOpacity = false,
  ...rest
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
    onPress?.();
  };

  const handlePressOut = () => {
    scaleAndOpacity.value = withSpring({ scale: 1, opacity: 1 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleAndOpacity.value.scale }],
    opacity: scaleAndOpacity.value.opacity,
  }));

  const Button = withoutOpacity ? TouchableWithoutFeedback : TouchableOpacity;

  return (
    <Button
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      delayPressOut={delayPressOut}
      {...rest}
    >
      <Animated.View
        style={[animatedStyle, ...(Array.isArray(style) ? style : [style])]}
      >
        {children}
      </Animated.View>
    </Button>
  );
};

export default ScalableTouchView;

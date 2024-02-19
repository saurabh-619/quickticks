import { appStyleConstants, getUISize } from "@styles";
import { FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import {
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  Text,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface CTAButtonProps {
  text: string;
  onClick: (event: GestureResponderEvent) => void;
}

const CTAButton: React.FC<CTAButtonProps> = ({ text, onClick }) => {
  const scaleAndOpacity = useSharedValue({ scale: 1, opacity: 1 });

  const handlePressIn = (event: GestureResponderEvent) => {
    scaleAndOpacity.value = withSpring(
      { scale: 0.98, opacity: 0.75 },
      { damping: 10 }
    );
    onClick(event);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    scaleAndOpacity.value = withSpring({ scale: 1, opacity: 1 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleAndOpacity.value.scale }],
    opacity: scaleAndOpacity.value.opacity,
  }));

  return (
    <Animated.View style={[styles.cta, animatedStyle]}>
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    </Animated.View>
  );
};

export default CTAButton;

const styles = StyleSheet.create({
  cta: {
    backgroundColor: appStyleConstants.accentColor,
    paddingHorizontal: getUISize(1),
    paddingVertical: getUISize(1.5),
    borderRadius: 3,
  },
  text: {
    textAlign: "center",
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.TITLE1,
  },
});

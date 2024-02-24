import ChevronDownIcon from "@assets/images/icons/down.svg";
import ChevronUpIcon from "@assets/images/icons/up.svg";
import { getUISize } from "@styles";
import React from "react";
import { StyleSheet, TouchableWithoutFeedback } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";

interface TodoExpandIconProps {
  isExpanded: boolean;
  handleClick: () => void;
  [x: string]: any;
}

const TodoExpandIcon: React.FC<TodoExpandIconProps> = ({
  isExpanded,
  handleClick,
  ...props
}) => {
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const handleOnPress = () => {
    opacity.value = withSequence(
      withTiming(0.5),
      withDelay(200, withTiming(1))
    );
    handleClick?.();
  };

  return (
    <TouchableWithoutFeedback onPress={handleOnPress}>
      <Animated.View style={[styles.iconBg, animatedStyle]}>
        {isExpanded ? (
          <ChevronUpIcon {...props} />
        ) : (
          <ChevronDownIcon {...props} />
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default TodoExpandIcon;

const styles = StyleSheet.create({
  iconBg: {
    marginLeft: "auto",
    alignItems: "center",
    justifyContent: "center",
    padding: getUISize(1),
  },
});

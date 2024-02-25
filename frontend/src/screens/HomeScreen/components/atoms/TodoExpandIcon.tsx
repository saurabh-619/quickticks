import ChevronDownIcon from "@assets/images/icons/chevron-down.svg";
import ChevronUpIcon from "@assets/images/icons/chevron-up.svg";
import { getUISize } from "@styles";
import { CustomStyle } from "@utils";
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
  iconStyle?: CustomStyle;
  bgStyle?: CustomStyle;
  [x: string]: any;
}

const TodoExpandIcon: React.FC<TodoExpandIconProps> = ({
  isExpanded,
  handleClick,
  iconStyle,
  bgStyle,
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
      <Animated.View style={[bgStyle, animatedStyle]}>
        {isExpanded ? (
          <ChevronUpIcon {...props} style={iconStyle} />
        ) : (
          <ChevronDownIcon {...props} style={iconStyle} />
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

export default TodoExpandIcon;

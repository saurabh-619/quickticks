import { COLORS, FONTFAMILY, FONTSIZES, metrics } from "@theme";
import { Todo } from "@utils/schema";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ScalableTouchView } from "@components";
import { useDayContext } from "@hooks";
import { getUISize } from "@styles";
import { getEllipsedText } from "@utils";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolateColor,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import SubTodoList from "./SubTodoList";
import TodoCircleIcon from "./TodoCircleIcon";
import TodoExpandIcon from "./TodoExpandIcon";
import { useNavigation } from "@react-navigation/native";
import { StackNavigation } from "@navigation";

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const navigation = useNavigation<StackNavigation>();
  const { markATodoCompleted, markATodoUncompleted, deleteATodo } =
    useDayContext();
  const [isTodoExpanded, setIsTodoExpanded] = useState(false);

  const handleTodoCircleClicked = () => {
    if (todo.completedAt) {
      markATodoUncompleted?.(todo.id);
    } else {
      markATodoCompleted?.(todo.id);
    }
  };

  const handleTodoClicked = () => {
    navigation.navigate("DETAILS_SCREEN", { todo });
  };

  const toggleTodoExpand = () => setIsTodoExpanded((p) => !p);

  const getDoneStyle = (mandStyle: any) => {
    return [mandStyle, ...(todo.completedAt ? [styles.doneTodo] : [])];
  };

  const handleRemoveTodo = () => {
    setTimeout(() => {
      deleteATodo?.(todo.id);
    }, 500);
  };

  const isSwiping = useSharedValue(0);
  const onLeft = useSharedValue(true);
  const position = useSharedValue(0);
  const END_POSITION = metrics.screenWidth + 200;

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      isSwiping.value = withTiming(1, { duration: 200 });
      if (onLeft.value) {
        position.value = e.translationX;
      } else {
        position.value = END_POSITION + e.translationX;
      }
    })
    .onEnd(() => {
      if (position.value > metrics.screenWidth / 3.5) {
        position.value = withTiming(
          END_POSITION,
          { duration: 350 },
          (isFinished) => {
            if (isFinished && deleteATodo) {
              runOnJS(handleRemoveTodo)();
            }
          }
        );
        onLeft.value = false;
      } else {
        position.value = withTiming(0, { duration: 350 });
        onLeft.value = true;
      }
      isSwiping.value = withTiming(0, { duration: 200 });
    });

  const animatedPositionStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value }],
  }));
  const animatedColorStyle = useAnimatedStyle(() => ({
    color: interpolateColor(
      isSwiping.value,
      [0, 1],
      [COLORS.white, COLORS.status.error.default]
    ),
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={animatedPositionStyle}>
        <View style={styles.wrapper}>
          <Text style={styles.deleteText}>deleting...</Text>
          <ScalableTouchView
            onPress={handleTodoCircleClicked}
            animatedScale={0.9}
          >
            <TodoCircleIcon
              strokeWidth={2}
              style={getDoneStyle(styles.circleIcon)}
              isCompleted={Boolean(todo.completedAt)}
            />
          </ScalableTouchView>
          <ScalableTouchView onPress={handleTodoClicked}>
            <Animated.Text
              style={[getDoneStyle(styles.todoTitle), animatedColorStyle]}
            >
              {getEllipsedText(todo.title)}
            </Animated.Text>
          </ScalableTouchView>
          {todo.subTodos.length !== 0 && (
            <TodoExpandIcon
              isExpanded={isTodoExpanded}
              handleClick={toggleTodoExpand}
              strokeWidth={3.5}
              iconStyle={styles.todoExpandIcon}
              bgStyle={styles.todoExpandIconBg}
            />
          )}
        </View>
        {isTodoExpanded && (
          <SubTodoList todo={todo} style={styles.subTodoListWrapper} />
        )}
      </Animated.View>
    </GestureDetector>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    paddingVertical: getUISize(0.5),
  },
  deleteText: {
    color: COLORS.status.error.default,
    position: "absolute",
    left: -(metrics.screenWidth / 2 - 100),
  },
  circleIcon: {
    marginRight: getUISize(1.5),
    width: getUISize(2.5),
    height: getUISize(2.5),
    color: COLORS.white,
  },
  todoTitle: {
    fontSize: FONTSIZES.TITLE2,
    fontFamily: FONTFAMILY.MEDIUM,
  },
  doneTodo: {
    textDecorationLine: "line-through",
    textDecorationColor: COLORS.neutral[400],
    color: COLORS.neutral[400],
  },
  todoExpandIconBg: {
    marginLeft: "auto",
    paddingVertical: getUISize(0.5),
    paddingLeft: getUISize(1),
  },
  todoExpandIcon: {
    width: getUISize(2),
    height: getUISize(2),
    color: COLORS.neutral[600],
  },
  subTodoListWrapper: { marginLeft: getUISize(4) },
});

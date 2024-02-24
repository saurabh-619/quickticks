import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { Todo } from "@utils/schema";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ScalableTouchView } from "@components";
import { getUISize } from "@styles";
import TodoCircleIcon from "./atoms/TodoCircleIcon";
import { useDayContext } from "@hooks";
import TodoExpandIcon from "./atoms/TodoExpandIcon";

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const { markATodoCompleted, markATodoUncompleted } = useDayContext();
  const [isTodoExpanded, setIsTodoExpanded] = useState(false);

  const handleTodoCircleClicked = () => {
    if (Boolean(todo.completedAt)) {
      markATodoUncompleted?.(todo.id);
    } else {
      markATodoCompleted?.(todo.id);
    }
  };

  const handleTodoClicked = () => {};

  const toggleTodoExpand = () => setIsTodoExpanded((p) => !p);

  return (
    <View style={styles.wrapper}>
      <ScalableTouchView onPress={handleTodoCircleClicked} animatedScale={0.9}>
        <TodoCircleIcon
          strokeWidth={2}
          style={styles.circleIcon}
          isCompleted={Boolean(todo.completedAt)}
        />
      </ScalableTouchView>
      <ScalableTouchView onPress={handleTodoClicked}>
        <Text style={styles.todoTitle}>{todo.title}</Text>
      </ScalableTouchView>
      <TodoExpandIcon
        isExpanded={isTodoExpanded}
        handleClick={toggleTodoExpand}
        strokeWidth={3}
        style={styles.todoExpandIcon}
      />
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  circleIcon: {
    marginRight: getUISize(2),
    width: getUISize(4),
    height: getUISize(4),
    color: COLORS.brand,
  },
  todoTitle: {
    fontSize: FONTSIZES.TITLE2,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.neutral[100],
  },
  todoExpandIcon: {
    marginLeft: "auto",
    width: getUISize(2),
    height: getUISize(2),
    color: COLORS.neutral[600],
  },
});

import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { Todo } from "@utils/schema";
import React from "react";
import { StyleSheet, Text } from "react-native";

import { ScalableTouchView } from "@components";
import { getUISize } from "@styles";
import TodoCircleIcon from "./TodoCircleIcon";

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const handleTodoClicked = () => {};

  return (
    <ScalableTouchView style={styles.wrapper} onPress={handleTodoClicked}>
      <TodoCircleIcon
        width={16}
        height={16}
        color={COLORS.brand}
        strokeWidth={2}
        style={styles.icon}
        isCompleted={Boolean(todo.completedAt)}
      />
      <Text style={styles.todoTitle}>{todo.title}</Text>
    </ScalableTouchView>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  icon: { marginRight: getUISize(2) },
  todoTitle: {
    fontSize: FONTSIZES.TITLE2,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.neutral[100],
  },
});

import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { Todo } from "@utils/schema";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ScalableTouchView } from "@components";
import { useDayContext } from "@hooks";
import { getUISize } from "@styles";
import SubTodoList from "./SubTodoList";
import TodoCircleIcon from "./TodoCircleIcon";
import TodoExpandIcon from "./TodoExpandIcon";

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

  const getDoneStyle = (mandStyle: any) => {
    return [mandStyle, ...(Boolean(todo.completedAt) ? [styles.doneTodo] : [])];
  };

  return (
    <View>
      <View style={styles.wrapper}>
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
          <Text style={getDoneStyle(styles.todoTitle)}>{todo.title}</Text>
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
        <SubTodoList todo={todo} isTodoExpanded={isTodoExpanded} />
      )}
    </View>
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
  circleIcon: {
    marginRight: getUISize(1.5),
    width: getUISize(2.5),
    height: getUISize(2.5),
    color: COLORS.white,
  },
  todoTitle: {
    fontSize: FONTSIZES.TITLE2,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.white,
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
});

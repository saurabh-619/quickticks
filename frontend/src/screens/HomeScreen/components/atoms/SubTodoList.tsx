import { ScalableTouchView } from "@components";
import { useDayContext } from "@hooks";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { SubTodo, Todo } from "@utils/schema";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TodoCircleIcon from "./TodoCircleIcon";
import { getEllipsedText } from "@utils";

interface SubTodoListProps {
  todo: Todo;
  isTodoExpanded: boolean;
}

const SubTodoList: React.FC<SubTodoListProps> = ({ todo, isTodoExpanded }) => {
  const { markASubTodoCompleted, markASubTodoUncompleted } = useDayContext();

  const handleSubTodoCircleClicked = (subTodo: SubTodo) => () => {
    if (subTodo.completedAt) {
      markASubTodoUncompleted?.(subTodo.id, todo.id);
    } else {
      markASubTodoCompleted?.(subTodo.id, todo.id);
    }
  };

  const getSubTodoDoneStyle = (subTodo: SubTodo, mandStyle: any) => {
    return [
      mandStyle,
      ...(Boolean(subTodo.completedAt) ? [styles.doneTodo] : []),
    ];
  };

  return (
    <View style={styles.wrapper}>
      {todo.subTodos.map((subTodo, idx) => (
        <ScalableTouchView
          key={subTodo.id}
          onPress={handleSubTodoCircleClicked(subTodo)}
          style={styles.row}
        >
          <TodoCircleIcon
            strokeWidth={2}
            style={getSubTodoDoneStyle(subTodo, styles.circleIcon)}
            isCompleted={Boolean(subTodo.completedAt)}
          />
          <Text style={getSubTodoDoneStyle(subTodo, styles.title)}>
            {getEllipsedText(subTodo.title, 38)}
          </Text>
        </ScalableTouchView>
      ))}
    </View>
  );
};

export default SubTodoList;

const styles = StyleSheet.create({
  wrapper: {
    marginLeft: getUISize(4),
    marginTop: getUISize(1.5),
    gap: getUISize(1.5),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  circleIcon: {
    marginRight: getUISize(1.25),
    width: getUISize(1.5),
    height: getUISize(1.5),
    color: COLORS.white,
  },
  title: {
    fontFamily: FONTFAMILY.MEDIUM,
    fontSize: FONTSIZES.CAPTION,
    color: COLORS.white,
  },
  doneTodo: {
    textDecorationLine: "line-through",
    textDecorationColor: COLORS.neutral[400],
    color: COLORS.neutral[400],
  },
});

import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { TodoListSectionItem } from "@utils/schema";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TodoItem from "../TodoItem";

interface TodoListSectionProps {
  data: TodoListSectionItem;
}

const TodoListSection: React.FC<TodoListSectionProps> = ({
  data: { priority, todos },
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{priority.toLowerCase()} priority</Text>
      <View style={styles.todosWrapper}>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </View>
    </View>
  );
};

export default TodoListSection;

const styles = StyleSheet.create({
  container: {
    marginBottom: getUISize(4),
  },
  title: {
    fontSize: FONTSIZES.CAPTION,
    fontFamily: FONTFAMILY.REGULAR,
    color: COLORS.neutral[500],
    marginBottom: getUISize(3),
  },
  todosWrapper: {
    gap: getUISize(2),
  },
});

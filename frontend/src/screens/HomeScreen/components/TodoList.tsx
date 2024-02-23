import { useDayContext } from "@hooks";
import { allPriorities } from "@utils";
import { TodoListSectionItem, TodoPriority } from "@utils/schema";
import React, { useCallback, useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { TodoListSection } from "./atoms";

const TodoList = () => {
  const { dayData } = useDayContext();

  const data = useMemo<TodoListSectionItem[]>(() => {
    const result = allPriorities
      .map((priority: TodoPriority) => {
        const todos = dayData?.todos.filter(
          (todo) => todo.priority === priority
        );
        if (!todos || todos?.length === 0) return null;
        return {
          priority,
          todos,
        };
      })
      .filter(Boolean) as TodoListSectionItem[];
    return result;
  }, [dayData]);

  const renderItem = useCallback(({ item }: { item: TodoListSectionItem }) => {
    return <TodoListSection data={item} />;
  }, []);

  return (
    <View style={styles.container}>
      <FlatList data={data} renderItem={renderItem} />
    </View>
  );
};

export default TodoList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

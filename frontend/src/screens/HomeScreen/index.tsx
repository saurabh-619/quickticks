import { CTAButton, Content, Layout } from "@components";
import { HomeScreenProps } from "@navigation";
import React from "react";
import { StyleSheet } from "react-native";
import { Header, TodoList } from "./components";
import { EmptyTodoList } from "./components/atoms";
import { useDayContext } from "@hooks";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { dayData } = useDayContext();

  const handleAddTodo = (e: any) => {};

  if (!dayData) return null;

  return (
    <Layout>
      <Content>
        <Header />
        {dayData.todos.length ? <TodoList /> : <EmptyTodoList />}
      </Content>
      {!!dayData.todos.length && (
        <CTAButton text="add a new todo" onClick={handleAddTodo} />
      )}
    </Layout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});

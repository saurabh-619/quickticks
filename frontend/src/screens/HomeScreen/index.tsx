import { CTAButton, Content, Layout } from "@components";
import { useDayContext } from "@hooks";
import { HomeScreenProps } from "@navigation";
import React from "react";
import { EmptyTodoList, Header, TodoList } from "./components";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { dayData } = useDayContext();

  const handleAddTodo = (e: any) => {
    navigation.push('ADD_TODO')
  };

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

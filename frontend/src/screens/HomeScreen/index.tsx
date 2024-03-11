import { CTAButton, Content, Layout } from "@components";
import { useDayContext } from "@hooks";
import { HomeScreenProps } from "@navigation";
import React from "react";
import { EmptyTodoList, Header, TodoList } from "./components";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { dayData } = useDayContext();

  const handleAddTodo = () => {
    navigation.push("ADD_TODO", { descriptionText: "" });
  };

  return (
    <Layout>
      <Content>
        <Header />
        {dayData && dayData.todos.length !== 0 ? (
          <TodoList />
        ) : (
          <EmptyTodoList />
        )}
      </Content>
      {dayData && dayData.todos.length !== 0 && (
        <CTAButton text="add a new todo" onClick={handleAddTodo} />
      )}
    </Layout>
  );
};

export default HomeScreen;
